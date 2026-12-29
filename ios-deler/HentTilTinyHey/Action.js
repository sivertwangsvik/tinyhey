/* Kjøres bare når du selv trykker «Hent til Tiny Hey» på en side. Den tar teksten du ser, og ikke noe annet. */
var Hent = function () {};
Hent.prototype = {
    run: function (a) {
        var valgt = String(window.getSelection ? window.getSelection() : '');
        a.completionFunction({ tekst: (valgt.length > 40 ? valgt : document.body.innerText || '').slice(0, 60000) });
    },
    finalize: function (svar) {
        var no = /^(nb|nn|no)/i.test(navigator.language || ''), ok = svar && svar.ok, b = document.createElement('div'), s = b.style;
        b.setAttribute('role', 'status');
        b.textContent = ok ? (no ? 'Hentet! Lukk siden, så tar Tiny Hey resten.' : 'Got it! Close the page. Tiny Hey does the rest.') : (no ? 'Fant ingen tekst her. Prøv igjen når siden er ferdig lastet.' : 'No text here. Try again when the page has loaded.');
        s.position = 'fixed'; s.zIndex = '2147483647'; s.left = '16px'; s.right = '16px'; s.bottom = '32px'; s.padding = '18px 20px'; s.borderRadius = '16px';
        s.background = '#ffd23f'; s.color = '#14262b'; s.font = '700 18px/1.35 -apple-system, sans-serif'; s.textAlign = 'center';
        document.body.appendChild(b);
        setTimeout(function () { b.remove(); }, 8000);
    }
};
var ExtensionPreprocessingJS = new Hent();
