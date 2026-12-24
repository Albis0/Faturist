import type { ReactNode } from "react";
import "../styles/SlidePanel.css";

function SlidePanel({
	toggleSidePanelSlide,
	children,
}: {
	toggleSidePanelSlide: string;
	children: ReactNode;
}) {
	return (
		<div className={` slide-panel-wrapper  ${toggleSidePanelSlide} `}>
			{children}
		</div>
	);
}

export default SlidePanel;
