
// ---------------------------------------------------------------------------
// tuta-palette: restore the neutral colors Tuta Mail used up to release 309
// (before the Material 3 color tokens landed in release 310, October 2025).
// Appended to src/ui/builtinThemes.ts by apply.sh; upstream's generateThemes is renamed to
// upstreamGenerateThemes so that new upstream tokens keep their default values.
// ---------------------------------------------------------------------------

const classicRed = "#850122"
const classicSalmon = "#E99497"
const classicBlue = "#013E85"
const classicLightBlue = "#ACC7FF"

const classicStateBg: Partial<Theme> = {
	state_bg_hover: "#8B8B8B38",
	state_bg_focus: "#8B8B8B4A",
	state_bg_active: "#8B8B8B61",
}

const classicLightSurfaces: Partial<Theme> = {
	...classicStateBg,
	on_primary: "#FFFFFF",
	on_primary_container: "#FFFFFF",
	surface: "#FFFFFF",
	surface_container: "#F6F6F6",
	surface_container_high: "#EAEAEA",
	surface_container_highest: "#E1E1E1",
	on_surface: "#303030",
	on_surface_variant: "#707070",
	outline: "#868686",
	outline_variant: "#E1E1E1",
}

const classicDarkSurfaces: Partial<Theme> = {
	...classicStateBg,
	on_primary: "#232323",
	on_primary_container: "#232323",
	surface: "#111111",
	surface_container: "#232323",
	surface_container_high: "#363636",
	surface_container_highest: "#4E4E4E",
	on_surface: "#DDDDDD",
	on_surface_variant: "#AEAEAE",
	outline: "#999999",
	outline_variant: "#363636",
}

function classic(base: Theme, surfaces: Partial<Theme>, accent: string, logo: string): Theme {
	return Object.freeze<Theme>({ ...base, ...surfaces, primary: accent, primary_container: accent, logo })
}

export const generateThemes = (clientDetector: ClientDetector): Themes => {
	const themes = upstreamGenerateThemes(clientDetector)
	// Only the mail app (web, desktop, Android) gets the classic look; calendar and drive keep upstream colors.
	// In the mail app, light/dark are the red themes and light_secondary/dark_secondary the blue ones.
	if (clientDetector.isCalendarApp() || clientDetector.isDriveApp()) return themes
	return {
		...themes,
		light: classic(themes.light, classicLightSurfaces, classicRed, getAppLogo(classicRed, clientDetector)),
		dark: classic(themes.dark, classicDarkSurfaces, classicSalmon, getAppLogo("#C5C7C7", clientDetector)),
		light_secondary: classic(themes.light_secondary, classicLightSurfaces, classicBlue, getAppLogo("#C5C7C7", clientDetector)),
		dark_secondary: classic(themes.dark_secondary, classicDarkSurfaces, classicLightBlue, getAppLogo("#C5C7C7", clientDetector)),
	}
}
