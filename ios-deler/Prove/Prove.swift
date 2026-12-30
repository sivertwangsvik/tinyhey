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
    func testA_HentFraRegisteret() throws {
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
        // Siden selv skal si fra når teksten er hentet
        let hentet = app.webViews.staticTexts.matching(NSPredicate(format: "label BEGINSWITH %@ OR label BEGINSWITH %@", "Hentet!", "Got it!")).firstMatch
        var sett = false
        for n in 0..<12 {
            if hentet.waitForExistence(timeout: 5) { sett = true; break }
            if n == 0 || n == 3 || n == 11 { bilde("venter-paa-siden-\(n)") }
        }
        bilde("hentet-paa-siden")
        tre(app, "hentet-paa-siden")
        XCTAssertTrue(sett, "Siden sa aldri fra at teksten var hentet")
        guard let lukk = forste(["Done", "Ferdig", "Lukk", "Close"], i: app, 10) else {
            tre(app, "feil-lukk")
            return XCTFail("Fant ikke lukkeknappen")
        }
        lukk.tap()
        let sporsmal = XCUIApplication(bundleIdentifier: "com.apple.springboard").alerts.firstMatch
        for _ in 0..<10 {
            if sporsmal.exists {
                bilde("lov-til-aa-lime-inn")
                for navn in ["Allow Paste", "Tillat innliming", "Tillat"] where sporsmal.buttons[navn].exists { sporsmal.buttons[navn].tap() }
                break
            }
            if app.alerts.buttons["Allow Paste"].exists { bilde("lov-til-aa-lime-inn"); app.alerts.buttons["Allow Paste"].tap(); break }
            sleep(1)
        }
        // Bare appen sier «Jeg fant 2». Registersiden gjør det ikke.
        let ok = finnes("Jeg fant 2", 30)
        bilde("sakene")
        tre(app, "sakene")
        XCTAssertTrue(ok, "Sakene kom ikke inn i appen")
        XCTAssertFalse(app.buttons["ShareButton"].exists, "Registersiden ligger fortsatt oppå appen")
    }

    /// En vanlig PDF fra nettleseren, delt til appen
    func testB_DeltPdf() throws {
        try delPdf("faktura")
    }

    /// En innskannet PDF. Prøver også at telefonen leser teksten på bildet.
    func testC_SkannetPdf() throws {
        try delPdf("regning")
    }

    private func delPdf(_ fil: String) throws {
        let safari = XCUIApplication(bundleIdentifier: "com.apple.mobilesafari")
        app.launch()
        XCTAssertTrue(app.webViews.buttons.firstMatch.waitForExistence(timeout: 30))
        safari.open(URL(string: "https://inkassoregisteret.no/\(fil).pdf")!)
        sleep(25)
        for n in ["Fortsett", "Continue", "Ikke nå", "Not Now"] where safari.buttons[n].exists { safari.buttons[n].tap() }
        bilde(fil + "-safari")
        // Første trykk kan bare lukke et tips fra Safari, så prøv et par ganger
        for n in 0..<3 where forste(["ShareButton", "Share", "Del"], i: safari, 2) == nil {
            guard let mer = forste(["MoreMenuButton", "More", "Mer"], i: safari, 10) else { break }
            mer.tap()
            sleep(3)
            bilde(fil + "-mer-\(n)")
            tre(safari, fil + "-mer")
        }
        guard let del = forste(["ShareButton", "Del", "Share", "Del …", "Share…"], i: safari, 10) else {
            tre(safari, fil + "-feil-del")
            return XCTFail("Fant ikke del-knappen i Safari")
        }
        del.tap()
        sleep(5)
        sleep(3)
        bilde(fil + "-delemeny")
        tre(safari, fil + "-delemeny")
        // Appen ligger på raden med apper. Knappen «‹ Tiny Hey» øverst på skjermen er noe annet.
        let tiny = safari.descendants(matching: .any).matching(NSPredicate(format: "label CONTAINS %@ AND NOT (label CONTAINS %@) AND NOT (label BEGINSWITH %@)", "Tiny Hey", "Hent til", "Return")).firstMatch
        if !tiny.waitForExistence(timeout: 5) {
            for navn in ["More", "Mer"] where safari.cells[navn].exists || safari.buttons[navn].exists {
                (safari.cells[navn].exists ? safari.cells[navn] : safari.buttons[navn]).tap()
                sleep(3)
                bilde(fil + "-flere-apper")
                tre(safari, fil + "-flere-apper")
            }
        }
        XCTAssertTrue(tiny.waitForExistence(timeout: 5), "Tiny Hey er ikke i delemenyen for PDF")
        tiny.tap()
        let ok = finnes("Nordlys Kraft", 40) || app.webViews.textFields.matching(NSPredicate(format: "value CONTAINS[c] %@", "Nordlys Kraft")).firstMatch.exists
        bilde(fil + "-i-appen")
        tre(app, fil + "-i-appen")
        XCTAssertTrue(ok, "PDF-en ble ikke en regning")
    }
}
