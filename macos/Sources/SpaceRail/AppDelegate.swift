import AppKit
import Combine
import SpaceRailCore

@MainActor
final class AppDelegate: NSObject, NSApplicationDelegate, NSMenuDelegate {
    private let settings = AppSettings()
    private let shelfStore = ShelfStore()
    private let windowMonitor = WindowMonitor()
    private let thumbnailService = ThumbnailService()
    private let updateManager = UpdateManager()

    private var viewModel: WorkspaceViewModel!
    private var sidebarController: SidebarPanelController!
    private var settingsController: SettingsWindowController!
    private var hotKeyManager: HotKeyManager!
    private var statusItem: NSStatusItem?
    private var backgroundActivity: NSObjectProtocol?
    private var wakeObservers: [NSObjectProtocol] = []
    private var distributedWakeObserver: NSObjectProtocol?
    private var cancellables: Set<AnyCancellable> = []

    func applicationDidFinishLaunching(_ notification: Notification) {
        NSApp.setActivationPolicy(.accessory)
        backgroundActivity = ProcessInfo.processInfo.beginActivity(
            options: [.userInitiatedAllowingIdleSystemSleep],
            reason: "Keep SpaceRail edge trigger and global hotkey responsive without blocking system sleep"
        )
        NSApp.appearance = settings.appearanceMode.nsAppearance
        settings.$appearanceMode
            .dropFirst()
            .sink { mode in
                NSApp.appearance = mode.nsAppearance
            }
            .store(in: &cancellables)
        setupMainMenu()

        viewModel = WorkspaceViewModel(
            settings: settings,
            shelfStore: shelfStore,
            windowMonitor: windowMonitor,
            thumbnailService: thumbnailService
        )
        settingsController = SettingsWindowController(
            settings: settings,
            windowMonitor: windowMonitor,
            thumbnailService: thumbnailService,
            updateManager: updateManager,
            onShortcutRecordingChanged: { [weak self] recording in
                self?.hotKeyManager?.setSuspended(recording)
            }
        )
        viewModel.onOpenSettings = { [weak self] in
            self?.settingsController.show()
        }

        sidebarController = SidebarPanelController(
            settings: settings,
            viewModel: viewModel
        )
        sidebarController.onToggleHotKey = { [weak self] in
            self?.hotKeyManager?.dispatchAction(.toggleSidebar)
        }
        sidebarController.isSettingsWindowOpen = { [weak self] in
            self?.settingsController.isOpen ?? false
        }
        settingsController.onOpened = { [weak self] in
            self?.sidebarController.showSidebar(animated: true, makeKey: false)
        }

        setupStatusItem()
        setupHotKeys()

        let wsCenter = NSWorkspace.shared.notificationCenter
        let wakeNames: [NSNotification.Name] = [
            NSWorkspace.didWakeNotification,
            NSWorkspace.screensDidWakeNotification,
            NSWorkspace.sessionDidBecomeActiveNotification
        ]
        wakeObservers = wakeNames.map { name in
            wsCenter.addObserver(forName: name, object: nil, queue: .main) { [weak self] _ in
                Task { @MainActor in
                    self?.hotKeyManager?.handleSystemWake()
                }
            }
        }
        distributedWakeObserver = DistributedNotificationCenter.default().addObserver(
            forName: NSNotification.Name("com.apple.screenIsUnlocked"),
            object: nil,
            queue: .main
        ) { [weak self] _ in
            Task { @MainActor in
                self?.hotKeyManager?.handleSystemWake()
            }
        }

        windowMonitor.start()
        if settings.showThumbnails {
            thumbnailService.captureIfNeeded(for: windowMonitor.windows, enabled: true)
        }
    }

    func applicationWillTerminate(_ notification: Notification) {
        let wsCenter = NSWorkspace.shared.notificationCenter
        for observer in wakeObservers {
            wsCenter.removeObserver(observer)
        }
        wakeObservers.removeAll()
        if let distributedWakeObserver {
            DistributedNotificationCenter.default().removeObserver(distributedWakeObserver)
            self.distributedWakeObserver = nil
        }
        if let backgroundActivity {
            ProcessInfo.processInfo.endActivity(backgroundActivity)
            self.backgroundActivity = nil
        }
        sidebarController?.stop()
        windowMonitor.stop()
        hotKeyManager?.unregisterAll()
        shelfStore.save()
    }

    func applicationShouldHandleReopen(_ sender: NSApplication, hasVisibleWindows flag: Bool) -> Bool {
        sidebarController?.showSidebar(animated: true, makeKey: true)
        return true
    }

    // MARK: - Main Menu

    private func setupMainMenu() {
        let mainMenu = NSMenu()

        let appMenuItem = NSMenuItem()
        let appMenu = NSMenu(title: "SpaceRail")
        let settingsItem = NSMenuItem(title: "Settings…", action: #selector(openSettingsAction), keyEquivalent: ",")
        settingsItem.target = self
        appMenu.addItem(settingsItem)
        let updatesItem = NSMenuItem(title: "Check for Updates…", action: #selector(checkForUpdatesAction), keyEquivalent: "")
        updatesItem.target = self
        appMenu.addItem(updatesItem)
        appMenu.addItem(.separator())
        let quitItem = NSMenuItem(title: "Quit SpaceRail", action: #selector(quitAction), keyEquivalent: "q")
        quitItem.target = self
        appMenu.addItem(quitItem)
        appMenuItem.submenu = appMenu
        mainMenu.addItem(appMenuItem)

        let editMenuItem = NSMenuItem()
        let editMenu = NSMenu(title: "Edit")
        editMenu.addItem(withTitle: "Undo", action: Selector(("undo:")), keyEquivalent: "z")
        let redoItem = NSMenuItem(title: "Redo", action: Selector(("redo:")), keyEquivalent: "z")
        redoItem.keyEquivalentModifierMask = [.command, .shift]
        editMenu.addItem(redoItem)
        editMenu.addItem(.separator())
        editMenu.addItem(withTitle: "Cut", action: #selector(NSText.cut(_:)), keyEquivalent: "x")
        editMenu.addItem(withTitle: "Copy", action: #selector(NSText.copy(_:)), keyEquivalent: "c")
        editMenu.addItem(withTitle: "Paste", action: #selector(NSText.paste(_:)), keyEquivalent: "v")
        editMenu.addItem(withTitle: "Select All", action: #selector(NSText.selectAll(_:)), keyEquivalent: "a")
        editMenuItem.submenu = editMenu
        mainMenu.addItem(editMenuItem)

        NSApp.mainMenu = mainMenu
    }

    // MARK: - Menu Bar Status Item

    private func setupStatusItem() {
        let item = NSStatusBar.system.statusItem(withLength: NSStatusItem.variableLength)
        if let button = item.button {
            button.image = Self.makeMenuBarIcon()
            button.toolTip = "SpaceRail — Window Manager"
        }

        let menu = NSMenu()
        menu.delegate = self
        item.menu = menu
        statusItem = item
    }

    private static func makeMenuBarIcon() -> NSImage {
        let size = NSSize(width: 18, height: 18)
        let image = NSImage(size: size, flipped: false) { rect in
            let s: (CGFloat) -> CGFloat = { $0 * (rect.width / 100.0) }
            let r: (CGFloat, CGFloat, CGFloat, CGFloat) -> NSRect = { x, y, w, h in
                NSRect(x: s(x), y: rect.height - s(y) - s(h), width: s(w), height: s(h))
            }

            // Outer squircle border matching SpaceRail mark
            let outer = NSBezierPath(roundedRect: r(8, 8, 84, 84), xRadius: s(20), yRadius: s(20))
            NSColor.black.setStroke()
            outer.lineWidth = 1.25
            outer.stroke()

            // Left vertical rail with active Space pip cutout
            let rail = NSBezierPath(roundedRect: r(22, 22, 16, 56), xRadius: s(4), yRadius: s(4))
            NSColor.black.setFill()
            rail.fill()

            NSGraphicsContext.saveGraphicsState()
            NSGraphicsContext.current?.cgContext.setBlendMode(.clear)
            let pip = NSBezierPath(ovalIn: r(30 - 4.2, 36 - 4.2, 8.4, 8.4))
            pip.fill()
            NSGraphicsContext.restoreGraphicsState()

            // Upper window bar (solid)
            let topBar = NSBezierPath(roundedRect: r(46, 22, 32, 24), xRadius: s(4), yRadius: s(4))
            NSColor.black.setFill()
            topBar.fill()

            // Lower window bar (lighter opacity for hierarchy)
            let bottomBar = NSBezierPath(roundedRect: r(46, 54, 32, 24), xRadius: s(4), yRadius: s(4))
            NSColor.black.withAlphaComponent(0.45).setFill()
            bottomBar.fill()

            return true
        }
        image.isTemplate = true
        image.accessibilityDescription = "SpaceRail"
        return image
    }

    func menuNeedsUpdate(_ menu: NSMenu) {
        menu.removeAllItems()

        let toggleTitle = sidebarController.isVisible ? "Hide Sidebar" : "Show Sidebar"
        let keyEquivalent = settings.toggleSidebarShortcut?.menuKeyEquivalent ?? ""
        let toggleItem = NSMenuItem(title: toggleTitle, action: #selector(toggleSidebarAction), keyEquivalent: keyEquivalent)
        if let shortcut = settings.toggleSidebarShortcut, !keyEquivalent.isEmpty {
            toggleItem.keyEquivalentModifierMask = shortcut.modifiers.nsEventModifierFlags
        } else {
            toggleItem.keyEquivalentModifierMask = []
        }
        toggleItem.target = self
        menu.addItem(toggleItem)

        menu.addItem(.separator())

        let shelvesItem = NSMenuItem(title: "Group by Shelves", action: #selector(groupByShelvesAction), keyEquivalent: "")
        shelvesItem.state = settings.groupingMode == .byShelf ? .on : .off
        shelvesItem.target = self
        menu.addItem(shelvesItem)

        let appsItem = NSMenuItem(title: "Group by Apps", action: #selector(groupByAppsAction), keyEquivalent: "")
        appsItem.state = settings.groupingMode == .byApp ? .on : .off
        appsItem.target = self
        menu.addItem(appsItem)

        menu.addItem(.separator())

        let pinTitle = settings.presentationMode == .lockedVisible ? "Switch to Auto-Hide" : "Lock Sidebar Visible"
        let pinItem = NSMenuItem(title: pinTitle, action: #selector(togglePresentationModeAction), keyEquivalent: "")
        pinItem.target = self
        menu.addItem(pinItem)

        let allSpacesItem = NSMenuItem(title: "Show All Spaces", action: #selector(toggleShowAllSpacesAction), keyEquivalent: "")
        allSpacesItem.state = settings.showAllSpaces ? .on : .off
        allSpacesItem.target = self
        menu.addItem(allSpacesItem)

        let refreshItem = NSMenuItem(title: "Refresh Windows", action: #selector(refreshAction), keyEquivalent: "r")
        refreshItem.target = self
        menu.addItem(refreshItem)

        menu.addItem(.separator())

        let settingsItem = NSMenuItem(title: "Settings…", action: #selector(openSettingsAction), keyEquivalent: ",")
        settingsItem.target = self
        menu.addItem(settingsItem)

        let updatesItem = NSMenuItem(title: "Check for Updates…", action: #selector(checkForUpdatesAction), keyEquivalent: "")
        updatesItem.isEnabled = updateManager.canCheckForUpdates
        updatesItem.target = self
        menu.addItem(updatesItem)

        let quitItem = NSMenuItem(title: "Quit SpaceRail", action: #selector(quitAction), keyEquivalent: "q")
        quitItem.target = self
        menu.addItem(quitItem)
    }

    // MARK: - HotKeys

    private func setupHotKeys() {
        hotKeyManager = HotKeyManager { [weak self] action in
            Task { @MainActor in
                self?.handleHotKey(action)
            }
        }
        hotKeyManager.setToggleShortcut(settings.toggleSidebarShortcut)

        settings.$toggleSidebarShortcut
            .dropFirst()
            .receive(on: RunLoop.main)
            .sink { [weak self] shortcut in
                self?.hotKeyManager?.setToggleShortcut(shortcut)
            }
            .store(in: &cancellables)

        windowMonitor.$isAccessibilityGranted
            .removeDuplicates()
            .receive(on: RunLoop.main)
            .sink { [weak self] granted in
                if granted {
                    self?.hotKeyManager?.refreshEventTapIfNeeded()
                }
            }
            .store(in: &cancellables)
    }

    private func handleHotKey(_ action: HotKeyAction) {
        switch action {
        case .toggleSidebar:
            sidebarController.toggleSidebar()
        }
    }

    // MARK: - Menu Actions

    @objc private func toggleSidebarAction() {
        sidebarController.toggleSidebar()
    }

    @objc private func groupByShelvesAction() {
        settings.groupingMode = .byShelf
    }

    @objc private func groupByAppsAction() {
        settings.groupingMode = .byApp
    }

    @objc private func togglePresentationModeAction() {
        settings.presentationMode = (settings.presentationMode == .lockedVisible) ? .autoHide : .lockedVisible
    }

    @objc private func toggleShowAllSpacesAction() {
        settings.showAllSpaces.toggle()
    }

    @objc private func refreshAction() {
        viewModel.refreshWindows()
    }

    @objc private func openSettingsAction() {
        settingsController.show()
    }

    @objc private func checkForUpdatesAction() {
        updateManager.checkForUpdates()
    }

    @objc private func quitAction() {
        NSApp.terminate(nil)
    }
}
