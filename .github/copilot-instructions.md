# Project Guidelines

## Code Style
Use path aliases `@/*` for imports (maps to root, configured in tsconfig.json). Always import from `@/components`, `@/hooks`, `@/constants` — never relative paths.

Theming system: Color definitions in `constants/theme.ts` with light/dark variants. Use `useThemeColor` hook for resolution; components accept optional `lightColor`/`darkColor` props.

Component styles: Use `StyleSheet.create()` for static styles. Combine animations with Reanimated v4 for performant motion.

Typing convention: Props typed as `ComponentNameProps` extending React Native's base props. Use `PropsWithChildren` for generic children.

## Architecture
File-based routing via Expo Router v6 with typed routes enabled. Root layout in `app/_layout.tsx` configures navigation groups and theme provider.

Tab navigation in `app/(tabs)/_layout.tsx` with two screens: index (home), explore (feature showcase).

Component hierarchy: Themed components (ThemedText, ThemedView) as base wrappers. Specialty components include ParallaxScrollView (Reanimated parallax), HapticTab (iOS haptic feedback), Collapsible (animated accordion), HelloWave (animated emoji), IconSymbol (platform-specific icons).

State management: Pure React hooks + React Navigation context. No additional state libraries.

## Build and Test
Install dependencies: `npm install`

Start development server: `npm start` (interactive platform selection)

Platform-specific: `npm run android`, `npm run ios`, `npm run web`

Linting: `npm run lint` (expo-config preset)

No test runner configured. Project focuses on development with linting support.

## Conventions
New architecture enabled (React 19, React Native 0.81.5 with unstable new architecture) — test native modules for compatibility.

Reanimated v4 quirks: Animation syntax uses CSS-like object keys; `interpolate()` requires array inputs.

Platform-specific: Use `Platform.select()` for iOS/Android/web branching. Haptic feedback and SF Symbols are iOS-only with fallbacks.

Avoid running `npm run reset-project` (destructive script that moves code to /app-example/).

See [README.md](README.md) for basic setup and framework links.</content>
<parameter name="filePath">c:\Users\APP MOVILES\taller1\.github\copilot-instructions.md