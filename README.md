# Apple Eras

A short history of iPhone software, told through seven phones. Each phone is drawn in CSS at true relative size (geometry in millimetres) and runs an interactive recreation of the interface it shipped with:

| Year | Phone | Software | Try |
| --- | --- | --- | --- |
| 2007 | iPhone | iPhone OS 1 | Slide to unlock, press home to lock |
| 2010 | iPhone 4 | iOS 4 | Write on the Notes legal pad |
| 2013 | iPhone 5s | iOS 7 | Parallax wallpaper, drag to unlock |
| 2017 | iPhone X | iOS 11 | Open an app, swipe up to go home |
| 2020 | iPhone 12 | iOS 14 | Flip the widget stack |
| 2022 | iPhone 14 Pro | iOS 16 | Expand the Dynamic Island |
| 2025 | iPhone 17 Pro | iOS 26 | Toggle Liquid Glass clear icons |

## Run

```sh
npm install
npm run dev
```

## Icons

`public/icons` holds app icons rendered from the artwork installed on a Mac running macOS 26 or later (which shares its icon designs with iOS), plus a few iOS-only icons from the Xcode iOS Simulator runtime. Regenerate them with:

```sh
swift scripts/extract-icons.swift public/icons
```

The 2007 glossy icons and all device hardware are drawn in code.

Fan-made and not affiliated with or endorsed by Apple Inc. iPhone, iOS and the app icons are trademarks and property of Apple Inc.
