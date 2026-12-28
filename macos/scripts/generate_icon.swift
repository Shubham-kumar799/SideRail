import AppKit
import Foundation

guard CommandLine.arguments.count >= 2 else {
    fputs("Usage: swift generate_icon.swift <output_icns_path>\n", stderr)
    exit(1)
}

let outputURL = URL(fileURLWithPath: CommandLine.arguments[1])
let fileManager = FileManager.default
let tempRoot = fileManager.temporaryDirectory.appendingPathComponent("SpaceRailIcon-\(UUID().uuidString)")
let iconsetURL = tempRoot.appendingPathComponent("AppIcon.iconset")

do {
    try fileManager.createDirectory(at: iconsetURL, withIntermediateDirectories: true)
} catch {
    fputs("Failed to create temp iconset directory: \(error)\n", stderr)
    exit(1)
}

defer {
    try? fileManager.removeItem(at: tempRoot)
}

func srgbColor(_ hex: UInt32, alpha: CGFloat = 1.0) -> CGColor {
    let r = CGFloat((hex >> 16) & 0xFF) / 255.0
    let g = CGFloat((hex >> 8) & 0xFF) / 255.0
    let b = CGFloat(hex & 0xFF) / 255.0
    return CGColor(colorSpace: CGColorSpace(name: CGColorSpace.sRGB)!, components: [r, g, b, alpha])!
}

func renderIcon(pixelSize: Int) -> Data? {
    let size = CGFloat(pixelSize)
    guard let rep = NSBitmapImageRep(
        bitmapDataPlanes: nil,
        pixelsWide: pixelSize,
        pixelsHigh: pixelSize,
        bitsPerSample: 8,
        samplesPerPixel: 4,
        hasAlpha: true,
        isPlanar: false,
        colorSpaceName: .deviceRGB,
        bytesPerRow: 0,
        bitsPerPixel: 0
    ) else {
        return nil
    }

    rep.size = NSSize(width: size, height: size)

    NSGraphicsContext.saveGraphicsState()
    guard let nsContext = NSGraphicsContext(bitmapImageRep: rep) else {
        NSGraphicsContext.restoreGraphicsState()
        return nil
    }
    NSGraphicsContext.current = nsContext
    let ctx = nsContext.cgContext

    ctx.clear(CGRect(x: 0, y: 0, width: size, height: size))

    // Apple HIG squircle outer inset (92x92 in a 100x100 SVG coordinate space)
    let scale = size / 100.0
    func s(_ v: CGFloat) -> CGFloat { v * scale }
    func r(_ x: CGFloat, _ y: CGFloat, _ w: CGFloat, _ h: CGFloat) -> CGRect {
        // Flip Y from SVG top-left origin to AppKit bottom-left origin
        CGRect(x: s(x), y: size - s(y) - s(h), width: s(w), height: s(h))
    }

    // Subtle drop shadow matching macOS icon depth
    let outerSquircle = CGPath(roundedRect: r(4, 4, 92, 92), cornerWidth: s(22), cornerHeight: s(22), transform: nil)
    ctx.saveGState()
    if pixelSize >= 64 {
        ctx.setShadow(
            offset: CGSize(width: 0, height: -s(1.6)),
            blur: s(3.2),
            color: srgbColor(0x000000, alpha: 0.28)
        )
    }
    ctx.addPath(outerSquircle)
    ctx.setFillColor(srgbColor(0x151513))
    ctx.fillPath()
    ctx.restoreGState()

    // Inner hairline border (#2D2D28)
    let innerBorder = CGPath(roundedRect: r(6, 6, 88, 88), cornerWidth: s(20), cornerHeight: s(20), transform: nil)
    ctx.addPath(innerBorder)
    ctx.setStrokeColor(srgbColor(0x2D2D28))
    ctx.setLineWidth(max(1.0, s(1.5)))
    ctx.strokePath()

    // Left vertical ivory rail (#F6F4EE)
    let railPath = CGPath(roundedRect: r(20, 20, 14, 60), cornerWidth: s(4), cornerHeight: s(4), transform: nil)
    ctx.addPath(railPath)
    ctx.setFillColor(srgbColor(0xF6F4EE))
    ctx.fillPath()

    // Vermilion active pip (#D94A2B)
    ctx.setFillColor(srgbColor(0xD94A2B))
    ctx.fillEllipse(in: r(27 - 3.6, 34 - 3.6, 7.2, 7.2))

    // Upper window bar (#F6F4EE)
    let topBar = CGPath(roundedRect: r(42, 20, 38, 27), cornerWidth: s(4), cornerHeight: s(4), transform: nil)
    ctx.addPath(topBar)
    ctx.setFillColor(srgbColor(0xF6F4EE))
    ctx.fillPath()

    // Lower muted window bar (#6F6C63)
    let bottomBar = CGPath(roundedRect: r(42, 53, 38, 27), cornerWidth: s(4), cornerHeight: s(4), transform: nil)
    ctx.addPath(bottomBar)
    ctx.setFillColor(srgbColor(0x6F6C63))
    ctx.fillPath()

    NSGraphicsContext.restoreGraphicsState()
    return rep.representation(using: .png, properties: [:])
}

let entries: [(String, Int)] = [
    ("icon_16x16.png", 16),
    ("icon_16x16@2x.png", 32),
    ("icon_32x32.png", 32),
    ("icon_32x32@2x.png", 64),
    ("icon_128x128.png", 128),
    ("icon_128x128@2x.png", 256),
    ("icon_256x256.png", 256),
    ("icon_256x256@2x.png", 512),
    ("icon_512x512.png", 512),
    ("icon_512x512@2x.png", 1024)
]

for (filename, px) in entries {
    guard let data = renderIcon(pixelSize: px) else {
        fputs("Failed to render \(filename)\n", stderr)
        exit(1)
    }
    do {
        try data.write(to: iconsetURL.appendingPathComponent(filename))
    } catch {
        fputs("Failed to write \(filename): \(error)\n", stderr)
        exit(1)
    }
}

let outputDir = outputURL.deletingLastPathComponent()
do {
    try fileManager.createDirectory(at: outputDir, withIntermediateDirectories: true)
} catch {
    fputs("Failed to create output directory: \(error)\n", stderr)
    exit(1)
}

let process = Process()
process.executableURL = URL(fileURLWithPath: "/usr/bin/iconutil")
process.arguments = ["-c", "icns", iconsetURL.path, "-o", outputURL.path]

do {
    try process.run()
    process.waitUntilExit()
    if process.terminationStatus != 0 {
        fputs("iconutil failed with status \(process.terminationStatus)\n", stderr)
        exit(process.terminationStatus)
    }
} catch {
    fputs("Failed to invoke iconutil: \(error)\n", stderr)
    exit(1)
}

print("Generated icon at \(outputURL.path)")
