#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
CV_DIR="$ROOT_DIR/cv"
PUBLIC_DIR="$ROOT_DIR/public"

cleanup() {
  "$ROOT_DIR/scripts/clean-cv.sh"
}
trap cleanup EXIT

"$ROOT_DIR/scripts/check-cv-deps.sh"

cd "$CV_DIR"
latexmk -xelatex -file-line-error -halt-on-error -interaction=nonstopmode \
  cv.tex resume.tex

# XeLaTeX's log records the page count, so CI needs no extra packages.
if ! tr '\n' ' ' < resume.log | grep -q 'Output written on .*(1 page,'; then
  echo "resume.pdf has to fit on one page." >&2
  exit 1
fi
if grep -Eq 'Overfull \\[hv]box' resume.log; then
  echo "resume.pdf has overflowing content." >&2
  exit 1
fi

mkdir -p "$PUBLIC_DIR"
cp cv.pdf resume.pdf "$PUBLIC_DIR/"
