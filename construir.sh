#!/bin/sh
# Arma el juego en 
cd "$(dirname "$0")" && rm -rf app && node_modules/.bin/esbuild src/inicio.js --bundle --splitting --format=esm --minify --target=es2022 --outdir=app --entry-names=[name] --chunk-names=[name]-[hash] --log-level=warning && node_modules/.bin/esbuild src/estilo.css --bundle --minify '--external:f/*' --outfile=estilo.css --log-level=warning && sed "s/VER/$(date +%s)/g" index.src.html > index.html && ls app
