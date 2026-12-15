# tuta-palette

Unofficial builds of [Tuta Mail](https://github.com/tutao/tutanota) for Linux and Android with the color theme Tuta used up to release 309 (September 2025). The red light theme has neutral grey surfaces and the dark red `#850122` accent, and the red dark theme has black and dark grey surfaces with the salmon `#E99497` accent. The blue themes use the same surfaces with `#013E85` and `#ACC7FF` accents. This project is not affiliated with Tutao GmbH.

Release 310 switched Tuta to Material 3 color tokens with tinted surfaces. Upstream renamed the tokens, so this project can't revert the old theme file. [`patch/classic-theme.ts`](patch/classic-theme.ts) maps the old colors onto the new tokens instead, for the mail app's red and blue light and dark themes. Every other color, the OLED dark theme, and the calendar and drive apps stay as upstream ships them.

It also adds two Material You themes to Settings > Appearance. Light or dark follows the system for both:

- **Material You (system colors)** uses the system color scheme. On Android 14 and newer that is the same set of dynamic colors the system apps use. Android 12 and 13 use the wallpaper accent color, and the desktop app uses the accent color from the XDG desktop portal (KDE Plasma, GNOME) or from Windows and macOS. Without a system accent color it falls back to the classic theme.
- **Material You (custom color)** generates the palette from a color you pick.

The app checks the system colors again when it comes back to the foreground. [`patches/`](patches) contains these changes.

A scheduled workflow checks for new upstream desktop and Android releases every six hours, applies the patch to the release tag, and publishes the result here as `desktop-<version>` and `android-<version>` releases.

## Install

**Android.** [Add it to Obtainium](https://apps.obtainium.imranr.dev/redirect?r=obtainium://app/%7B%22id%22%3A%22de.tutao.tutanota%22%2C%22url%22%3A%22https%3A%2F%2Fgithub.com%2FD3SOX%2Ftuta-palette%22%2C%22author%22%3A%22D3SOX%22%2C%22name%22%3A%22Tuta%20Mail%20%28tuta-palette%29%22%2C%22additionalSettings%22%3A%22%7B%5C%22filterReleaseTitlesByRegEx%5C%22%3A%5C%22%5EAndroid%5C%22%7D%22%7D) to get updates, or download the APK from the latest `android-*` release. The Obtainium link filters release titles by `^Android`, so it ignores the desktop and pacman releases. The APK has the official app ID `de.tutao.tutanota` but a different signing key. Android only installs it over the official app if signature checks are disabled (for example with CorePatch). Otherwise, uninstall the official app first and log in again.

**Arch Linux.** CI publishes a signed pacman repository as assets of the [`pacman`](https://github.com/D3SOX/tuta-palette/releases/tag/pacman) release. Trust its signing key and add the repository:

```sh
curl -fsSL https://raw.githubusercontent.com/D3SOX/tuta-palette/main/pacman/tuta-palette.asc | sudo pacman-key --add -
sudo pacman-key --lsign-key AD98F7925CF795DA62ECB44C0FBDD97D555788A8
printf '\n[tuta-palette]\nServer = https://github.com/D3SOX/tuta-palette/releases/download/pacman\n' | sudo tee -a /etc/pacman.conf
sudo pacman -Sy tutanota-desktop-palette-bin
```

The package `tutanota-desktop-palette-bin` installs to `/opt/tutanota-desktop` and replaces `tutanota-desktop-bin` from the AUR. Your existing profile in `~/.config/tutanota-desktop` keeps working, and `pacman -Syu` installs new releases.

**Other Linux.** Download `tutanota-desktop-linux.AppImage` from the latest `desktop-*` release.

The AppImage and the APK don't update themselves. Upstream releases about once a week, and Tuta's servers eventually reject old clients, so install new releases when they appear.

## License

GPL-3.0, like upstream.
