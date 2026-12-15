// Renders an HTML file to a JPEG at a fixed size (used for the social share image).
// Usage: swift scripts/og/render-image.swift <input.html> <output.jpg> [width] [height]
import AppKit
import WebKit

let args = CommandLine.arguments
let input = URL(fileURLWithPath: args[1]).standardizedFileURL
let output = URL(fileURLWithPath: args[2])
let width = CGFloat(Double(args.count > 3 ? args[3] : "1200") ?? 1200)
let height = CGFloat(Double(args.count > 4 ? args[4] : "630") ?? 630)
let root = input.deletingLastPathComponent().deletingLastPathComponent().deletingLastPathComponent()

final class Shot: NSObject, WKNavigationDelegate {
    let web = WKWebView(frame: NSRect(x: 0, y: 0, width: width, height: height))
    func start() { web.navigationDelegate = self; web.loadFileURL(input, allowingReadAccessTo: root) }
    func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
        let js = """
        await document.fonts.ready;
        await Promise.all([...document.images].map(i => i.decode().catch(() => 0)));
        const bg = getComputedStyle(document.querySelector('.photo')).backgroundImage.slice(5, -2);
        await new Promise(r => { const i = new Image(); i.onload = i.onerror = r; i.src = bg; });
        return 1;
        """
        webView.callAsyncJavaScript(js, arguments: [:], in: nil, in: .page) { _ in
            DispatchQueue.main.asyncAfter(deadline: .now() + 1.5) {
                let config = WKSnapshotConfiguration()
                config.rect = CGRect(x: 0, y: 0, width: width, height: height)
                config.snapshotWidth = NSNumber(value: Double(width))
                webView.takeSnapshot(with: config) { image, error in
                    guard let image, let tiff = image.tiffRepresentation, let rep = NSBitmapImageRep(data: tiff),
                          let jpg = rep.representation(using: .jpeg, properties: [.compressionFactor: 0.86]) else {
                        print("snapshot failed: \(String(describing: error))"); exit(1)
                    }
                    try! jpg.write(to: output)
                    print("wrote \(rep.pixelsWide)x\(rep.pixelsHigh) \(output.path)")
                    exit(0)
                }
            }
        }
    }
}
let app = NSApplication.shared
app.setActivationPolicy(.prohibited)
let shot = Shot()
shot.start()
DispatchQueue.main.asyncAfter(deadline: .now() + 60) { print("timed out"); exit(1) }
app.run()
