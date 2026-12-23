#!/usr/bin/env bash
# Applies the tuta-palette changes to a tutanota checkout: apply.sh <path-to-tutanota> <version>
set -euo pipefail
here=$(cd "$(dirname "$0")" && pwd)
version=$2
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

# Upstream sometimes tags a release without committing its version bump. The app then reports an older version
# than the release, and Obtainium offers the same update forever. Set the version from the release tag.
package="$1/package.json"
gradle="$1/app-android/gradle.properties"
sed -i "s/^\t\"version\": \".*\",$/\t\"version\": \"$version\",/" "$package"
sed -i "s/^de\.tutao\.versionName=.*/de.tutao.versionName=$version/" "$gradle"
if [ "$(jq -r .version "$package")" != "$version" ] || ! grep -qxF "de.tutao.versionName=$version" "$gradle"; then
	echo "apply.sh: upstream changed where the app version is stored, update apply.sh" >&2
	exit 1
fi

for patch in "$here"/patches/*.patch; do
	git -C "$1" apply --whitespace=nowarn "$patch"
	echo "apply.sh: applied $(basename "$patch")"
done
echo "apply.sh: done"
