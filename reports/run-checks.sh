#!/bin/bash
# Runs every check after the build, without stopping at the first failure.
cd "$(dirname "$0")/.."
npm run build >/dev/null 2>&1 || { echo BUILD FAIL; exit 1; }
for c in "node scripts/check-layout.mjs ." "node scripts/check-sources.mjs ." "python3 scripts/check-simulateurs.py ." "python3 scripts/check-hreflang.py ." "python3 scripts/check-anglais.py ." "python3 scripts/check-portefeuille.py ." "python3 scripts/check-cookies.py ." "node scripts/check-url-propre.mjs ." "node scripts/check-premier-ecran.mjs ." "node scripts/check-droits.mjs ." "node scripts/check-copie.mjs ." "node scripts/check-nombres.mjs ." "node scripts/check-contraste.mjs ." "node scripts/check-saisie.mjs ." "python3 scripts/check-regles.py ." "python3 scripts/check-motcle.py ."; do
  echo "=== $c"; $c 2>&1 | tail -25; echo "--- rc ${PIPESTATUS[0]}"
done
