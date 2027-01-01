import {
	CodeIcon,
	FolderIcon,
	ImageIcon,
	InvoiceIcon,
	RefreshIcon,
	SaveIcon,
	SettingsIcon,
	TerminalIcon,
} from "mikon-icons/kiri";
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
					<InvoiceIcon accent="#ff4a26" className="toolbarIcon" />
					<span>Xslt Aç</span>
				</button>
				<button
					type="button"
					className="saveFile toolbarButton"
					onClick={onOpenXml}
				>
					<CodeIcon accent="#ff4a26" className="toolbarIcon" />
					<span>Xml Aç</span>
				</button>
				<button
					type="button"
					className="saveFile toolbarButton"
					onClick={onManualSave}
				>
					<SaveIcon accent="#ff4a26" className="toolbarIcon" />
					<span>Kaydet</span>
				</button>
				<button
					type="button"
					className="saveFile toolbarButton"
					onClick={onSaveAs}
				>
					<FolderIcon accent="#ff4a26" className="toolbarIcon" />
					<span>Farklı Kaydet</span>
				</button>
				<button type="button" className="toolbarButton" onClick={onRefresh}>
					<RefreshIcon accent="#ff4a26" className="toolbarIcon" />
					<span>Yenile</span>
				</button>
				<button type="button" className="toolbarButton" onClick={onDevTools}>
					<TerminalIcon accent="#ff4a26" className="toolbarIcon" />
					<span>DevTools</span>
				</button>
			</div>
			<div className="toolbarRight">
				<button
					type="button"
					className="toolbarButton"
					onClick={toggleConverter}
				>
					<ImageIcon accent="#ff4a26" className="converterIcon toolbarIcon" />
				</button>
				<button
					type="button"
					className="toolbarButton"
					onClick={toggleSettings}
				>
					<SettingsIcon accent="#ff4a26" className="settingsIcon toolbarIcon" />
				</button>
			</div>
		</div>
	);
}

export default Toolbar;
