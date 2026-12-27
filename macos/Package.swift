// swift-tools-version: 5.9
import PackageDescription

let package = Package(
    name: "SideRail",
    platforms: [
        .macOS(.v14)
    ],
    products: [
        .executable(name: "SideRail", targets: ["SideRail"]),
        .library(name: "SideRailCore", targets: ["SideRailCore"])
    ],
    dependencies: [
        .package(url: "https://github.com/sparkle-project/Sparkle", from: "2.6.0")
    ],
    targets: [
        .target(
            name: "SideRailCore",
            path: "Sources/SideRailCore"
        ),
        .executableTarget(
            name: "SideRail",
            dependencies: [
                "SideRailCore",
                .product(name: "Sparkle", package: "Sparkle")
            ],
            path: "Sources/SideRail"
        ),
        .testTarget(
            name: "SideRailCoreTests",
            dependencies: ["SideRailCore"],
            path: "Tests/SideRailCoreTests"
        )
    ]
)
