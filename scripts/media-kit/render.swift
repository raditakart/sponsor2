// Renders media-kit.html to a paginated PDF (one A4 page per .page element).
// Usage: swift scripts/media-kit/render.swift <input.html> <output.pdf>
import AppKit
import PDFKit
import WebKit

let args = CommandLine.arguments
guard args.count == 3 else {
    print("usage: render.swift <input.html> <output.pdf>")
    exit(1)
}
let input = URL(fileURLWithPath: args[1]).standardizedFileURL
let output = URL(fileURLWithPath: args[2])
let readRoot = input.deletingLastPathComponent().deletingLastPathComponent().deletingLastPathComponent()

let pageW: CGFloat = 794
let pageH: CGFloat = 1123

final class Renderer: NSObject, WKNavigationDelegate {
    let web: WKWebView
    var pages: Int = 0

    override init() {
        web = WKWebView(frame: NSRect(x: 0, y: 0, width: pageW, height: pageH * 2))
        super.init()
        web.navigationDelegate = self
    }

    func start() {
        web.loadFileURL(input, allowingReadAccessTo: readRoot)
    }

    func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
        let js = """
        await document.fonts.ready;
        await Promise.all([...document.images].map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; })));
        await Promise.all([...document.images].map(i => i.decode().catch(() => 0)));
        return document.querySelectorAll('.page').length;
        """
        webView.callAsyncJavaScript(js, arguments: [:], in: nil, in: .page) { result in
            switch result {
            case .success(let value):
                self.pages = (value as? Int) ?? 0
                self.web.setFrameSize(NSSize(width: pageW, height: pageH * CGFloat(self.pages)))
                DispatchQueue.main.asyncAfter(deadline: .now() + 2.0) { self.render(index: 0, into: PDFDocument()) }
            case .failure(let error):
                print("script error: \(error)")
                exit(1)
            }
        }
    }

    func webView(_ webView: WKWebView, didFail navigation: WKNavigation!, withError error: Error) {
        print("load failed: \(error)")
        exit(1)
    }

    func render(index: Int, into doc: PDFDocument) {
        guard index < pages else {
            doc.write(to: output)
            print("wrote \(pages) pages to \(output.path)")
            exit(0)
        }
        let config = WKPDFConfiguration()
        config.rect = CGRect(x: 0, y: CGFloat(index) * pageH, width: pageW, height: pageH)
        web.createPDF(configuration: config) { result in
            switch result {
            case .success(let data):
                if let page = PDFDocument(data: data)?.page(at: 0) {
                    doc.insert(page, at: doc.pageCount)
                }
                self.render(index: index + 1, into: doc)
            case .failure(let error):
                print("pdf error: \(error)")
                exit(1)
            }
        }
    }
}

let app = NSApplication.shared
app.setActivationPolicy(.prohibited)
let renderer = Renderer()
renderer.start()
DispatchQueue.main.asyncAfter(deadline: .now() + 60) {
    print("timed out")
    exit(1)
}
app.run()
