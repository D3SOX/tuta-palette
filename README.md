# tuta-palette

Unofficial builds of [Tuta Mail](https://github.com/tutao/tutanota) for Linux desktop and Android with classic and Material You color themes. This project is not affiliated with Tutao GmbH.

## Themes

### Classic

Restores Tuta Mail's colors from before upstream release 310 (October 2025):

- **Red:** neutral grey surfaces with a `#850122` accent in light mode and `#E99497` in dark mode.
- **Blue:** the same surfaces with `#013E85` in light mode and `#ACC7FF` in dark mode.

The calendar and drive apps and the OLED "true dark" theme keep their upstream colors.

### Material You

Adds two themes under Settings > Appearance. Both follow the system light or dark mode. In dark mode, surface layers use the classic dark theme's lightness steps for contrast.

- **Material You (system colors):** uses Android 14+ dynamic role colors, the wallpaper accent on Android 12 and 13, and on desktop the XDG portal accent color (KDE, GNOME) or the Windows/macOS accent. Falls back to classic when no system accent is available.
- **Material You (custom color):** builds a palette from a color picker.

## Install

### Android

[Add to Obtainium](https://apps.obtainium.imranr.dev/redirect?r=obtainium://app/%7B%22id%22%3A%22de.tutao.tutanota%22%2C%22url%22%3A%22https%3A%2F%2Fgithub.com%2FD3SOX%2Ftuta-palette%22%2C%22author%22%3A%22D3SOX%22%2C%22name%22%3A%22Tuta%20Mail%20%28tuta-palette%29%22%2C%22additionalSettings%22%3A%22%7B%5C%22filterReleaseTitlesByRegEx%5C%22%3A%5C%22%5EAndroid%5C%22%7D%22%7D) for updates, or download the APK from the latest `android-*` release.

The APK uses the official app ID `de.tutao.tutanota` with a different signing key. Installing it over the official app only works if signature checks are disabled (for example, with CorePatch). Otherwise, uninstall the official app first and log in again.

### Arch Linux

Trust the signing key, add the repository from the [`pacman`](https://github.com/D3SOX/tuta-palette/releases/tag/pacman) release, and install the package:

```sh
curl -fsSL https://raw.githubusercontent.com/D3SOX/tuta-palette/main/pacman/tuta-palette.asc | sudo pacman-key --add -
sudo pacman-key --lsign-key AD98F7925CF795DA62ECB44C0FBDD97D555788A8
printf '\n[tuta-palette]\nServer = https://github.com/D3SOX/tuta-palette/releases/download/pacman\n' | sudo tee -a /etc/pacman.conf
sudo pacman -Sy tutanota-desktop-palette-bin
```

`tutanota-desktop-palette-bin` replaces `tutanota-desktop-bin` and keeps your existing profile in `~/.config/tutanota-desktop`. Update with `pacman -Syu`.

### Other Linux

Download `tutanota-desktop-linux.AppImage` from the latest `desktop-*` release.

### Updates

The AppImage and APK do not auto-update. Upstream releases weekly and Tuta's servers eventually reject old clients.

## How it works

A GitHub Actions workflow checks upstream every 6 hours, applies [`patch/classic-theme.ts`](patch/classic-theme.ts) and [`patches/material-you.patch`](patches/material-you.patch) to each new release tag, and publishes:

- `desktop-<version>`: Linux AppImage
- `android-<version>`: Android APK
- `pacman`: signed Arch Linux repository

## License

GPL-3.0.
