import "../styles/previewNavbar.css";

function PreviewNavbar({
	activeTab,
	setActiveTab,
	docError,
}: {
	activeTab: string;
	setActiveTab: (next: string) => void;
	docError: string;
}) {
	return (
		<div className="tabs">
			<div className="tabsLeft">
				<button
					type="button"
					className={
						activeTab === "preview" ? "panelButton active" : "panelButton"
					}
					onClick={() => {
						setActiveTab("preview");
					}}
				>
					Önizleme
				</button>
				<button
					type="button"
					className={activeTab === "xml" ? "panelButton active" : "panelButton"}
					onClick={() => setActiveTab("xml")}
				>
					xml
				</button>
			</div>
			<div className="tabsRight">
				<span className="errorLine">{docError}</span>
			</div>
		</div>
	);
}

export default PreviewNavbar;
