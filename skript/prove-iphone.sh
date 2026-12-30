#!/bin/bash
# Kjører prøven på en virtuell iPhone. En oppdiktet side på byggemaskinen spiller registeret, så ingen ekte tjeneste blir spurt.
set -eo pipefail
ENHET="$1"; ROT="$PWD"; T="$RUNNER_TEMP/side"; mkdir -p "$T" "$ROT/ut"; cd "$T"
O=openssl; for P in /opt/homebrew /usr/local; do [ -x "$P/opt/openssl@3/bin/openssl" ] && O="$P/opt/openssl@3/bin/openssl"; done
"$O" req -x509 -newkey rsa:2048 -nodes -keyout ca.key -out ca.pem -days 30 -subj "/CN=Tiny Hey prove" 2>/dev/null
"$O" req -newkey rsa:2048 -nodes -keyout s.key -out s.csr -subj "/CN=inkassoregisteret.no" 2>/dev/null
printf 'subjectAltName=DNS:inkassoregisteret.no,DNS:www.inkassoregisteret.no\nextendedKeyUsage=serverAuth\nbasicConstraints=CA:FALSE\n' > e.txt
"$O" x509 -req -in s.csr -CA ca.pem -CAkey ca.key -CAcreateserial -out s.pem -days 30 -extfile e.txt 2>/dev/null
echo "127.0.0.1 inkassoregisteret.no www.inkassoregisteret.no" | sudo tee -a /etc/hosts >/dev/null
sudo dscacheutil -flushcache || true
cat > tjener.py <<PY
import http.server,ssl,os
os.chdir("$ROT/skript/proveside")
s=http.server.ThreadingHTTPServer(("127.0.0.1",443),http.server.SimpleHTTPRequestHandler)
c=ssl.SSLContext(ssl.PROTOCOL_TLS_SERVER);c.load_cert_chain("$T/s.pem","$T/s.key");s.socket=c.wrap_socket(s.socket,server_side=True);s.serve_forever()
PY
sudo nohup python3 tjener.py > "$ROT/ut/tjener.log" 2>&1 &
curl -sS --retry 40 --retry-delay 1 --retry-all-errors --cacert ca.pem https://inkassoregisteret.no/ 2>"$ROT/ut/curl.log" | grep -c "Oppdiktet side" || { cat "$ROT/ut/curl.log" "$ROT/ut/tjener.log"; exit 1; }
xcrun simctl keychain "$ENHET" add-root-cert ca.pem
cd "$ROT"
TEST_RUNNER_UT="$ROT/ut" xcodebuild test -project ios/App/App.xcodeproj -scheme App -configuration Debug -destination "id=$ENHET" -derivedDataPath ut/dd CODE_SIGNING_ALLOWED=NO > ut-prove.log 2>&1 || KODE=$?
xcrun simctl pbpaste "$ENHET" > ut/tavle.txt 2>&1 || true
xcrun simctl spawn "$ENHET" log show --last 20m --style compact --predicate 'process == "HentTilTinyHey" OR (eventMessage CONTAINS "HentTilTinyHey" AND messageType >= 16)' 2>/dev/null | tail -400 > ut/hent.log || true
xcrun simctl spawn "$ENHET" log show --last 25m --style compact --predicate 'process == "App" AND eventMessage CONTAINS "TinyHey"' 2>/dev/null | tail -40 > ut/app.log || true
cp ut-prove.log ut/; grep -E "error:|Test Case|\*\* TEST" ut-prove.log | head -40 | tee ut/rapport.txt
exit "${KODE:-0}"
