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
		<div className="toolbarWrapper">
			<div className="toolbarLeft">
				<button
					type="button"
					className="openFile toolbarButton"
					onClick={onOpen}
				>
					<FolderOpen24Filled className="toolbarIcon" />
					<span>Aç</span>
				</button>
				<button
					type="button"
					className="saveFile toolbarButton"
					onClick={onOpenXml}
				>
					<CodeBlock24Filled className="toolbarIcon" />
					<span>XML Aç</span>
				</button>
				<button
					type="button"
					className="saveFile toolbarButton"
					onClick={onManualSave}
				>
					<Save24Filled className="toolbarIcon" />
					<span>Kaydet</span>
				</button>
				<button
					type="button"
					className="saveFile toolbarButton"
					onClick={onSaveAs}
				>
					<SaveEdit24Filled className="toolbarIcon" />
					<span>Farklı Kaydet</span>
				</button>
				<button type="button" className="toolbarButton" onClick={onRefresh}>
					<ArrowClockwise24Filled className="toolbarIcon" />
					<span>Yenile</span>
				</button>
				<button type="button" className="toolbarButton" onClick={onDevTools}>
					<WindowDevTools24Filled className="toolbarIcon" />
					<span>DevTools</span>
				</button>
			</div>
			<div className="toolbarRight">
				<button
					type="button"
					className="toolbarButton"
					onClick={toggleConverter}
				>
					<ImageArrowForward24Filled className="converterIcon toolbarIcon" />
				</button>
				<button
					type="button"
					className="toolbarButton"
					onClick={toggleSettings}
				>
					<Settings24Filled className="settingsIcon toolbarIcon" />
				</button>
			</div>
		</div>
	);
}

export default Toolbar;
