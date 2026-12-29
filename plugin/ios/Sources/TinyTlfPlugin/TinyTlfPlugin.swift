import Capacitor
import Foundation
import UIKit
import Vision

/// Leser teksten på et bilde av en regning. Alt skjer på telefonen.
@objc(TinyTlfPlugin)
public class TinyTlfPlugin: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "TinyTlfPlugin"
    public let jsName = "TinyTlf"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "lesBilde", returnType: CAPPluginReturnPromise)
    ]

    @objc func lesBilde(_ call: CAPPluginCall) {
        guard let tekst = call.getString("data"),
              let data = Data(base64Encoded: tekst),
              let bilde = UIImage(data: data)?.cgImage else {
            call.reject("Fant ikke noe bilde")
            return
        }
        DispatchQueue.global(qos: .userInitiated).async {
            let bredde = Double(bilde.width)
            let hoyde = Double(bilde.height)
            let foresporsel = VNRecognizeTextRequest()
            foresporsel.recognitionLevel = .accurate
            foresporsel.usesLanguageCorrection = false
            let kan = (try? foresporsel.supportedRecognitionLanguages()) ?? []
            let vil = ["nb-NO", "no-NO", "da-DK", "de-DE", "en-US"].filter { kan.contains($0) }
            if !vil.isEmpty {
                foresporsel.recognitionLanguages = vil
            }
            do {
                try VNImageRequestHandler(cgImage: bilde, options: [:]).perform([foresporsel])
            } catch {
                call.reject(error.localizedDescription)
                return
            }
            var linjer: [JSObject] = []
            for funn in foresporsel.results ?? [] {
                guard let beste = funn.topCandidates(1).first else { continue }
                let boks = funn.boundingBox
                linjer.append([
                    "t": beste.string,
                    "x": Double(boks.minX) * bredde,
                    "y": (1.0 - Double(boks.minY)) * hoyde,
                    "b": Double(boks.width) * bredde,
                    "h": Double(boks.height) * hoyde
                ])
            }
            call.resolve(["linjer": linjer])
        }
    }
}
