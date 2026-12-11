#!/usr/bin/env bash
# Build the blog into dist/ for Cloudflare Pages.
# Only the files listed here are published; everything else in the repo stays private.
set -euo pipefail

rm -rf dist
mkdir dist

cp ./*.html dist/
cp blog.css blog.js robots.txt sitemap.xml _redirects _headers dist/
cp favicon.ico favicon.svg apple-touch-icon.png dist/

cp -R assets dist/

echo "Built dist/ with $(find dist -type f | wc -l | tr -d ' ') files:"
find dist -type f | sort