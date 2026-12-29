import Foundation
import UIKit
import UniformTypeIdentifiers

/// Legger teksten fra siden på utklippstavla i ti minutter. Tiny Hey plukker den opp når du lukker siden.
@objc(HentHandler)
class HentHandler: NSObject, NSExtensionRequestHandling {
    func beginRequest(with context: NSExtensionContext) {
        let vedlegg = context.inputItems
            .compactMap { $0 as? NSExtensionItem }
            .flatMap { $0.attachments ?? [] }
        let type = UTType.propertyList.identifier
        guard let side = vedlegg.first(where: { $0.hasItemConformingToTypeIdentifier(type) }) else {
            HentHandler.ferdig(context, ok: false)
            return
        }
        side.loadItem(forTypeIdentifier: type, options: nil) { data, _ in
            let alt = data as? [String: Any]
            let fraSiden = alt?[NSExtensionJavaScriptPreprocessingResultsKey] as? [String: Any]
            let tekst = (fraSiden?["tekst"] as? String ?? "").trimmingCharacters(in: .whitespacesAndNewlines)
            DispatchQueue.main.async {
                if tekst.count > 20 {
                    UIPasteboard.general.setItems(
                        [[UTType.utf8PlainText.identifier: tekst]],
                        options: [.localOnly: true, .expirationDate: Date().addingTimeInterval(600)])
                }
                HentHandler.ferdig(context, ok: tekst.count > 20)
            }
        }
    }

    private static func ferdig(_ context: NSExtensionContext, ok: Bool) {
        let svar = [NSExtensionJavaScriptFinalizeArgumentKey: ["ok": ok]] as NSDictionary
        let ting = NSExtensionItem()
        ting.attachments = [NSItemProvider(item: svar, typeIdentifier: UTType.propertyList.identifier)]
        context.completeRequest(returningItems: [ting], completionHandler: nil)
    }
}
