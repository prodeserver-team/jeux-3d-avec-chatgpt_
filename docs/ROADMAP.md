# Development Roadmap

The repository has two separate tracks. Changes to one track should not silently replace files from the other.

## Hack In Minecraft

1. Re-test every 0.1.1-beta module in the actual modified client.
2. Record browser and operating-system compatibility results.
3. Fix input handling only after confirming the relevant client input path.
4. Update the feature-status page when a feature has been tested.

Advanced features named in the README remain unimplemented; this roadmap does not claim they are ready.

## 3D browser games

1. Keep the Three.js source, styles and HTML entry point separated.
2. Test desktop keyboard and mobile touch controls.
3. Improve character animation, environment details and game feedback.
4. Add future game projects as separate folders under `games/`.

## Release hygiene

- Keep the original Galactic Client HTML unchanged.
- Keep modified client copies separate from the original.
- Do not replace existing project files without a verified backup and explicit approval.
- Verify every new path and internal link before announcing a release.
