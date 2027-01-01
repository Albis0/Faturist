import type { ReactNode } from "react";
import "../styles/SlidePanel.css";

function SlidePanel({
	slidePanelClass,
	children,
}: {
	slidePanelClass: string;
	children: ReactNode;
}) {
	return (
		<div className={` slidePanelWrapper  ${slidePanelClass} `}>{children}</div>
	);
}

export default SlidePanel;
