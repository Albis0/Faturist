import { useEffect, useState } from "react";

// ? Holds the theme and autosave , remembers after start
function useSettings() {
	const [isAutoSaveOn, setIsAutoSaveOn] = useState(
		localStorage.getItem("isAutoSaveOn") === "true",
	);
	const [theme, setTheme] = useState(localStorage.getItem("theme") ?? "dark");

	useEffect(() => {
		document.documentElement.dataset.theme = theme;
	}, [theme]);

	useEffect(() => {
		localStorage.setItem("theme", theme);
		localStorage.setItem("isAutoSaveOn", String(isAutoSaveOn));
	}, [theme, isAutoSaveOn]);

	return { isAutoSaveOn, setIsAutoSaveOn, theme, setTheme };
}

export default useSettings;
