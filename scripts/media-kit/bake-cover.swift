// Bakes the dark fade into the media kit cover photo (PDF renderers drop CSS alpha gradients over images).
// Usage: swift scripts/media-kit/bake-cover.swift <input.jpg> <output.jpg>
import AppKit
let a = CommandLine.arguments
let src = NSImage(contentsOfFile: a[1])!
let W = 1588, H = 1040  // 2x of 794 x 520
let rep = NSBitmapImageRep(bitmapDataPlanes: nil, pixelsWide: W, pixelsHigh: H, bitsPerSample: 8, samplesPerPixel: 4, hasAlpha: true, isPlanar: false, colorSpaceName: .deviceRGB, bytesPerRow: 0, bitsPerPixel: 0)!
NSGraphicsContext.saveGraphicsState()
NSGraphicsContext.current = NSGraphicsContext(bitmapImageRep: rep)
let s = src.size
let scale = max(CGFloat(W) / s.width, CGFloat(H) / s.height)
let dw = s.width * scale, dh = s.height * scale
// object-position: center 60%
src.draw(in: NSRect(x: (CGFloat(W) - dw) / 2, y: (CGFloat(H) - dh) * 0.4, width: dw, height: dh))
let bg = NSColor(srgbRed: 10/255, green: 11/255, blue: 13/255, alpha: 1)
let g = NSGradient(colorsAndLocations: (bg, 0.02), (bg.withAlphaComponent(0.35), 0.45), (bg.withAlphaComponent(0.55), 1.0))!
g.draw(in: NSRect(x: 0, y: 0, width: W, height: H), angle: 90)
NSGraphicsContext.restoreGraphicsState()
try! rep.representation(using: .jpeg, properties: [.compressionFactor: 0.82])!.write(to: URL(fileURLWithPath: a[2]))
print("ok")
