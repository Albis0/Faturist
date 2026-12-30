import {
	ArrowClockwise24Filled,
	CodeBlock24Filled,
	FolderOpen24Filled,
	ImageArrowForward24Filled,
	Save24Filled,
	SaveEdit24Filled,
	Settings24Filled,
	WindowDevTools24Filled,
} from "@fluentui/react-icons";
import "../styles/toolbar.css";

function Toolbar({
	onOpen,
	onSaveAs,
	onOpenXml,
	toggleSettings,
	onRefresh,
	onDevTools,
	toggleConverter,
	onManualSave,
}: {
	onOpen: () => Promise<void>;
	onSaveAs: () => Promise<void>;
	onOpenXml: () => Promise<void>;
	toggleSettings: () => void;
	onRefresh: () => void;
	onDevTools: () => void;
	toggleConverter: () => void;
	onManualSave: () => void;
}) {
	return (
		<div className="toolbar-wrapper">
			<div className="toolbar-left">
				<button
					type="button"
					className="open-file toolbar-button"
					onClick={onOpen}
				>
					<FolderOpen24Filled className="toolbar-icon" />
					<span>Aç</span>
				</button>
				<button
					type="button"
					className="save-file toolbar-button"
					onClick={onOpenXml}
				>
					<CodeBlock24Filled className="toolbar-icon" />
					<span>XML Aç</span>
				</button>
				<button
					type="button"
					className="save-file toolbar-button"
					onClick={onManualSave}
				>
					<Save24Filled className="toolbar-icon" />
					<span>Kaydet</span>
				</button>
				<button
					type="button"
					className="save-file toolbar-button"
					onClick={onSaveAs}
				>
					<SaveEdit24Filled className="toolbar-icon" />
					<span>Farklı Kaydet</span>
				</button>
				<button type="button" className="toolbar-button" onClick={onRefresh}>
					<ArrowClockwise24Filled className="toolbar-icon" />
					<span>Yenile</span>
				</button>
				<button type="button" className="toolbar-button" onClick={onDevTools}>
					<WindowDevTools24Filled className="toolbar-icon" />
					<span>DevTools</span>
				</button>
			</div>
			<div className="toolbar-right">
				<button
					type="button"
					className="toolbar-button"
					onClick={toggleConverter}
				>
					<ImageArrowForward24Filled className="converter-icon toolbar-icon" />
				</button>
				<button
					type="button"
					className="toolbar-button"
					onClick={toggleSettings}
				>
					<Settings24Filled className="settings-icon toolbar-icon" />
				</button>
			</div>
		</div>
	);
}

export default Toolbar;
