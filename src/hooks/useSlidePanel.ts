import { useEffect, useState } from "react";

function useSlidePanel() {
	const [isSlidePanelActive, setIsSlidePanelActive] = useState(false);
	const [slidePanelContent, setSlidePanelContent] = useState("settings");
	const toggleSidePanelSlide = isSlidePanelActive ? "" : "slide-panel-closed";
	function toggleSettings(): void {
		setSlidePanelContent("settings");
		setIsSlidePanelActive((isSettingsActive) => !isSettingsActive);
	}
	function toggleConverter(): void {
		setSlidePanelContent("converter");
		setIsSlidePanelActive((isSettingsActive) => !isSettingsActive);
	}
	useEffect(() => {
		function handleEscKeyDown(event: KeyboardEvent) {
			if (event.key === "Escape") {
				event.preventDefault();
				setIsSlidePanelActive(false);
			}
		}
		window.addEventListener("keydown", handleEscKeyDown);
		return () => window.removeEventListener("keydown", handleEscKeyDown);
	}, []);
	return {
		isSlidePanelActive,
		slidePanelContent,
		toggleSidePanelSlide,
		toggleSettings,
		toggleConverter,
		setIsSlidePanelActive,
	};
}

export default useSlidePanel;
