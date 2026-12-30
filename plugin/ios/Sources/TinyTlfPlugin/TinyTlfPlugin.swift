import Capacitor
import CoreML
import Foundation
import UIKit
import Vision

/// Leser teksten på et bilde av en regning. Alt skjer på telefonen.
@objc(TinyTlfPlugin)
public class TinyTlfPlugin: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "TinyTlfPlugin"
    public let jsName = "TinyTlf"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "lesBilde", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "logg", returnType: CAPPluginReturnPromise)
    ]

    /// Feilmeldinger fra nettdelen, så de kan finnes igjen i telefonens logg
    @objc func logg(_ call: CAPPluginCall) {
        NSLog("TinyHey: %@", call.getString("t") ?? "")
        call.resolve()
    }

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
            #if targetEnvironment(simulator)
            // Virtuelle telefoner mangler brikken som ekte telefoner bruker til dette
            if #available(iOS 17.0, *), let steg = try? foresporsel.supportedComputeStageDevices {
                for (del, enheter) in steg {
                    let cpu = enheter.first { if case .cpu = $0 { return true } else { return false } }
                    foresporsel.setComputeDevice(cpu, for: del)
                }
            }
            #endif
            do {
                try VNImageRequestHandler(cgImage: bilde, options: [:]).perform([foresporsel])
            } catch {
                NSLog("TinyHey: bildelesing: %@", String(describing: error))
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
