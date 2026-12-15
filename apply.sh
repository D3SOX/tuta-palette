#!/usr/bin/env bash
# Applies the classic theme to a tutanota checkout: apply.sh <path-to-tutanota>
set -euo pipefail
here=$(cd "$(dirname "$0")" && pwd)
file="$1/src/ui/builtinThemes.ts"
marker='export const generateThemes = (clientDetector: ClientDetector): Themes => {'
if [ "$(grep -cF "$marker" "$file")" != 1 ]; then
	echo "apply.sh: upstream changed generateThemes in $file, update patch/classic-theme.ts" >&2
	exit 1
fi
sed -i 's/^export const generateThemes = (clientDetector: ClientDetector): Themes => {$/const upstreamGenerateThemes = (clientDetector: ClientDetector): Themes => {/' "$file"
cat "$here/patch/classic-theme.ts" >>"$file"

# Upstream declares --custom-desktop-release without a value placeholder but with choices, so commander
# rejects it. Give it an optional value so that `--custom-desktop-release ""` (no auto-updates) works.
desktop="$1/buildSrc/desktop.js"
if grep -qF '"-c,--custom-desktop-release",' "$desktop"; then
	sed -i 's/"-c,--custom-desktop-release",/"-c,--custom-desktop-release [url]",/' "$desktop"
fi
for patch in "$here"/patches/*.patch; do
	git -C "$1" apply --whitespace=nowarn "$patch"
	echo "apply.sh: applied $(basename "$patch")"
done
echo "apply.sh: classic theme applied to $file"
