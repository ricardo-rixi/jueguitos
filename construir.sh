#!/bin/sh
# Arma el juego en public/
cd "$(dirname "$0")" && rm -rf public/app && node_modules/.bin/esbuild src/inicio.js --bundle --splitting --format=esm --minify --target=es2022 --outdir=public/app --entry-names=[name] --chunk-names=[name]-[hash] --log-level=warning && node_modules/.bin/esbuild src/estilo.css --bundle --minify '--external:f/*' '--external:h/*' '--external:m/*' '--external:g/*' '--external:c/*' '--external:o/*' '--external:w/*' --outfile=public/estilo.css --log-level=warning && sed "s/VER/$(date +%s)/g" index.src.html > public/index.html && ls -la public/app
