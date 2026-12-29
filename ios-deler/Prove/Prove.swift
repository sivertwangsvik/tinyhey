import XCTest

/// Trykker seg gjennom appen på en virtuell iPhone, slik et menneske ville gjort.
/// Registeret er en oppdiktet side på byggemaskinen, aldri det ekte.
final class Prove: XCTestCase {
    private let app = XCUIApplication()
    private let ut = ProcessInfo.processInfo.environment["UT"] ?? NSTemporaryDirectory()

    override func setUp() {
        continueAfterFailure = false
        addUIInterruptionMonitor(withDescription: "Spørsmål fra telefonen") { boks in
            for navn in ["Tillat innliming", "Allow Paste", "Tillat", "Allow", "OK"] where boks.buttons[navn].exists {
                boks.buttons[navn].tap()
                return true
            }
            return false
        }
        app.launchArguments = ["-AppleLanguages", "(nb)", "-AppleLocale", "nb_NO"]
    }

    private func bilde(_ navn: String) {
        try? XCUIScreen.main.screenshot().pngRepresentation.write(to: URL(fileURLWithPath: ut + "/" + navn + ".png"))
    }

    private func tre(_ e: XCUIElement, _ navn: String) {
        try? e.debugDescription.write(toFile: ut + "/" + navn + ".txt", atomically: true, encoding: .utf8)
    }

    /// Knapp eller lenke i selve appen, funnet på teksten
    private func trykk(_ tekst: String, fil: StaticString = #filePath, linje: UInt = #line) {
        let treff = app.webViews.descendants(matching: .any)
            .matching(NSPredicate(format: "(elementType == %d OR elementType == %d) AND label CONTAINS[c] %@", XCUIElement.ElementType.button.rawValue, XCUIElement.ElementType.link.rawValue, tekst))
            .firstMatch
        if !treff.waitForExistence(timeout: 30) {
            bilde("feil-" + tekst)
            tre(app, "feil-" + tekst)
            XCTFail("Fant ikke «\(tekst)»", file: fil, line: linje)
        }
        treff.tap()
    }

    private func finnes(_ tekst: String, _ sekunder: TimeInterval) -> Bool {
        app.webViews.staticTexts.matching(NSPredicate(format: "label CONTAINS[c] %@", tekst)).firstMatch.waitForExistence(timeout: sekunder)
    }

    private func forste(_ navn: [String], i flate: XCUIElement, _ sekunder: TimeInterval) -> XCUIElement? {
        let slutt = Date().addingTimeInterval(sekunder)
        while Date() < slutt {
            for n in navn {
                let e = flate.descendants(matching: .any)[n].firstMatch
                if e.exists { return e }
            }
            usleep(300_000)
        }
        return nil
    }

    /// Hele veien: åpne registeret, logge inn (later som), «Hent til Tiny Hey», lukke, og se at sakene er der
    func testHentFraRegisteret() throws {
        app.launch()
        trykk("Meny")
        trykk("Regninger")
        trykk("Inkasso")
        bilde("inkasso")
        trykk("Åpne Inkassoregisteret")
        guard let del = forste(["ShareButton", "Del", "Share"], i: app, 30) else {
            bilde("feil-delknapp")
            tre(app, "feil-delknapp")
            return XCTFail("Fant ikke del-knappen")
        }
        sleep(3)
        bilde("registeret")
        del.tap()
        sleep(3)
        bilde("delemenyen")
        let hent = app.descendants(matching: .any).matching(NSPredicate(format: "label == %@", "Hent til Tiny Hey")).firstMatch
        for _ in 0..<5 where !(hent.exists && hent.isHittable) {
            app.swipeUp()
            sleep(1)
        }
        tre(app, "delemenyen")
        bilde("delemenyen-nede")
        XCTAssertTrue(hent.exists, "«Hent til Tiny Hey» er ikke i delemenyen")
        hent.tap()
        sleep(4)
        bilde("hentet-paa-siden")
        guard let lukk = forste(["Done", "Ferdig", "Lukk", "Close"], i: app, 10) else {
            tre(app, "feil-lukk")
            return XCTFail("Fant ikke lukkeknappen")
        }
        lukk.tap()
        sleep(2)
        let sporsmal = XCUIApplication(bundleIdentifier: "com.apple.springboard").alerts.firstMatch
        if sporsmal.waitForExistence(timeout: 4) {
            bilde("lov-til-aa-lime-inn")
            for navn in ["Tillat innliming", "Allow Paste"] where sporsmal.buttons[navn].exists { sporsmal.buttons[navn].tap() }
        }
        app.tap()
        let ok = finnes("Nordlys", 15)
        bilde("sakene")
        tre(app, "sakene")
        XCTAssertTrue(ok, "Sakene kom ikke inn i appen")
    }

    /// En innskannet PDF fra nettleseren, delt til appen. Prøver både deling og bildelesing.
    func testDeltPdf() throws {
        let safari = XCUIApplication(bundleIdentifier: "com.apple.mobilesafari")
        app.launch()
        XCTAssertTrue(app.webViews.buttons.firstMatch.waitForExistence(timeout: 30))
        safari.open(URL(string: "https://inkassoregisteret.no/regning.pdf")!)
        sleep(6)
        for n in ["Fortsett", "Continue", "Ikke nå", "Not Now"] where safari.buttons[n].exists { safari.buttons[n].tap() }
        bilde("pdf-safari")
        if let mer = forste(["MoreMenuButton"], i: safari, 3), !safari.buttons["ShareButton"].exists { mer.tap(); sleep(1); bilde("pdf-mer") }
        guard let del = forste(["ShareButton", "Del", "Share"], i: safari, 10) else {
            tre(safari, "feil-pdf-del")
            return XCTFail("Fant ikke del-knappen i Safari")
        }
        del.tap()
        sleep(3)
        bilde("pdf-delemeny")
        tre(safari, "pdf-delemeny")
        let tiny = safari.descendants(matching: .any).matching(NSPredicate(format: "label == %@", "Tiny Hey")).firstMatch
        XCTAssertTrue(tiny.waitForExistence(timeout: 5), "Tiny Hey er ikke i delemenyen for PDF")
        tiny.tap()
        let ok = finnes("Nordlys Kraft", 40) || app.webViews.textFields.matching(NSPredicate(format: "value CONTAINS[c] %@", "Nordlys Kraft")).firstMatch.exists
        bilde("pdf-i-appen")
        tre(app, "pdf-i-appen")
        XCTAssertTrue(ok, "PDF-en ble ikke en regning")
    }
}
