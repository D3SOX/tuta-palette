
// ---------------------------------------------------------------------------
// tuta-classic: restore the neutral colors Tuta Mail used up to release 309
// (before the Material 3 color tokens landed in release 310, October 2025).
// Appended to src/ui/builtinThemes.ts by apply.sh; upstream's generateThemes is renamed to
// upstreamGenerateThemes so that new upstream tokens keep their default values.
// ---------------------------------------------------------------------------

const classicRed = "#850122"
const classicSalmon = "#E99497"

const classicLight: Partial<Theme> = {
	primary: classicRed,
	on_primary: "#FFFFFF",
	primary_container: classicRed,
	on_primary_container: "#FFFFFF",
	surface: "#FFFFFF",
	surface_container: "#F6F6F6",
	surface_container_high: "#EAEAEA",
	surface_container_highest: "#E1E1E1",
	on_surface: "#303030",
	on_surface_variant: "#707070",
	outline: "#868686",
	outline_variant: "#E1E1E1",
	state_bg_hover: "#8B8B8B38",
	state_bg_focus: "#8B8B8B4A",
	state_bg_active: "#8B8B8B61",
}

const classicDark: Partial<Theme> = {
	primary: classicSalmon,
	on_primary: "#232323",
	primary_container: classicSalmon,
	on_primary_container: "#232323",
	surface: "#111111",
	surface_container: "#232323",
	surface_container_high: "#363636",
	surface_container_highest: "#4E4E4E",
	on_surface: "#DDDDDD",
	on_surface_variant: "#AEAEAE",
	outline: "#999999",
	outline_variant: "#363636",
	state_bg_hover: "#8B8B8B38",
	state_bg_focus: "#8B8B8B4A",
	state_bg_active: "#8B8B8B61",
}

export const generateThemes = (clientDetector: ClientDetector): Themes => {
	const themes = upstreamGenerateThemes(clientDetector)
	// Only the mail app (web, desktop, Android) gets the classic look; calendar and drive keep upstream colors.
	if (clientDetector.isCalendarApp() || clientDetector.isDriveApp()) return themes
	return {
		...themes,
		light: Object.freeze<Theme>({ ...themes.light, ...classicLight, logo: getAppLogo(classicRed, clientDetector) }),
		dark: Object.freeze<Theme>({ ...themes.dark, ...classicDark, logo: getAppLogo("#C5C7C7", clientDetector) }),
	}
}
