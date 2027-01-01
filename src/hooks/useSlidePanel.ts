import { useEffect, useState } from "react";

// ? SlidePanel: open/closed, what is inside panel , closes with ESC

function useSlidePanel() {
	const [isSlidePanelActive, setIsSlidePanelActive] = useState(false);
	const [slidePanelContent, setSlidePanelContent] = useState("settings");
	const slidePanelClass = isSlidePanelActive ? "" : "slide-panel-closed";

	function toggleSettings(): void {
		setSlidePanelContent("settings");
		setIsSlidePanelActive((isActive) => !isActive);
	}
	function toggleConverter(): void {
		setSlidePanelContent("converter");
		setIsSlidePanelActive((isActive) => !isActive);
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
		slidePanelClass,
		toggleSettings,
		toggleConverter,
		setIsSlidePanelActive,
	};
}

export default useSlidePanel;
