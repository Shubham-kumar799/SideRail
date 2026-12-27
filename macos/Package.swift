// swift-tools-version: 5.9
import PackageDescription

let package = Package(
    name: "SpaceRail",
    platforms: [
        .macOS(.v14)
    ],
    products: [
        .executable(name: "SpaceRail", targets: ["SpaceRail"]),
        .library(name: "SpaceRailCore", targets: ["SpaceRailCore"])
    ],
    dependencies: [
        .package(url: "https://github.com/sparkle-project/Sparkle", from: "2.6.0")
    ],
    targets: [
        .target(
            name: "SpaceRailCore",
            path: "Sources/SpaceRailCore"
        ),
        .executableTarget(
            name: "SpaceRail",
            dependencies: [
                "SpaceRailCore",
                .product(name: "Sparkle", package: "Sparkle")
            ],
            path: "Sources/SpaceRail"
        ),
        .testTarget(
            name: "SpaceRailCoreTests",
            dependencies: ["SpaceRailCore"],
            path: "Tests/SpaceRailCoreTests"
        )
    ]
)
