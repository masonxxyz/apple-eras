// Renders app icons installed on this Mac (macOS 26+ uses the same icon
// artwork as iOS) and a few iOS simulator PNGs into public/icons.
import AppKit

let out = URL(fileURLWithPath: CommandLine.arguments[1])
let size = 1024
let crop = NSRect(x: 100, y: 100, width: 824, height: 824) // icon body on the macOS 1024 grid
let px = 256

let mac: [String: String] = [
  "phone": "/System/Applications/Phone.app", "messages": "/System/Applications/Messages.app",
  "mail": "/System/Applications/Mail.app", "safari": "/Applications/Safari.app",
  "music": "/System/Applications/Music.app", "calendar": "/System/Applications/Calendar.app",
  "photos": "/System/Applications/Photos.app", "maps": "/System/Applications/Maps.app",
  "weather": "/System/Applications/Weather.app", "clock": "/System/Applications/Clock.app",
  "notes": "/System/Applications/Notes.app", "reminders": "/System/Applications/Reminders.app",
  "settings": "/System/Applications/System Settings.app", "stocks": "/System/Applications/Stocks.app",
  "calculator": "/System/Applications/Calculator.app", "store": "/System/Applications/App Store.app",
  "podcasts": "/System/Applications/Podcasts.app", "contacts": "/System/Applications/Contacts.app",
  "facetime": "/System/Applications/FaceTime.app", "books": "/System/Applications/Books.app",
  "news": "/System/Applications/News.app", "tv": "/System/Applications/TV.app",
  "home": "/System/Applications/Home.app", "findmy": "/System/Applications/FindMy.app",
  "shortcuts": "/System/Applications/Shortcuts.app", "voicememos": "/System/Applications/VoiceMemos.app",
  "freeform": "/System/Applications/Freeform.app", "journal": "/System/Applications/Journal.app",
  "camera": "/System/Applications/Photo Booth.app",
]

func save(_ rep: NSBitmapImageRep, _ name: String) {
  let data = rep.representation(using: .png, properties: [:])!
  try! data.write(to: out.appendingPathComponent("\(name).png"))
}

func bitmap(_ w: Int) -> NSBitmapImageRep {
  NSBitmapImageRep(bitmapDataPlanes: nil, pixelsWide: w, pixelsHigh: w, bitsPerSample: 8,
                   samplesPerPixel: 4, hasAlpha: true, isPlanar: false, colorSpaceName: .deviceRGB,
                   bytesPerRow: 0, bitsPerPixel: 0)!
}

for (name, path) in mac {
  guard FileManager.default.fileExists(atPath: path) else { print("missing \(name)"); continue }
  let icon = NSWorkspace.shared.icon(forFile: path)
  icon.size = NSSize(width: size, height: size)
  let rep = bitmap(px)
  NSGraphicsContext.saveGraphicsState()
  NSGraphicsContext.current = NSGraphicsContext(bitmapImageRep: rep)
  NSGraphicsContext.current?.imageInterpolation = .high
  icon.draw(in: NSRect(x: 0, y: 0, width: px, height: px), from: crop, operation: .copy, fraction: 1)
  NSGraphicsContext.restoreGraphicsState()
  save(rep, name)
}

// iOS-only apps: the simulator runtime ships 120px PNGs.
let rt = "/Library/Developer/CoreSimulator/Volumes/iOS_24B8117/Library/Developer/CoreSimulator/Profiles/Runtimes/iOS 27.2.simruntime/Contents/Resources/RuntimeRoot/Applications/"
for (name, app) in ["health": "Health", "wallet": "Passbook", "files": "Files"] {
  let p = rt + app + ".app/AppIcon60x60@2x.png"
  if let img = NSImage(contentsOfFile: p) {
    let rep = bitmap(120)
    NSGraphicsContext.saveGraphicsState()
    NSGraphicsContext.current = NSGraphicsContext(bitmapImageRep: rep)
    img.draw(in: NSRect(x: 0, y: 0, width: 120, height: 120))
    NSGraphicsContext.restoreGraphicsState()
    save(rep, name)
  } else { print("missing \(name)") }
}
print("done")
