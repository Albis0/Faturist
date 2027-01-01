import {
	CodeIcon,
	EditIcon,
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
					<InvoiceIcon accent="var(--icon-accent)" className="toolbarIcon" />
					<span>XSLT Aç</span>
				</button>
				<button
					type="button"
					className="saveFile toolbarButton"
					onClick={onOpenXml}
				>
					<CodeIcon accent="var(--icon-accent)" className="toolbarIcon" />
					<span>XML Aç</span>
				</button>
				<button
					type="button"
					className="saveFile toolbarButton"
					onClick={onManualSave}
				>
					<SaveIcon accent="var(--icon-accent)" className="toolbarIcon" />
					<span>Kaydet</span>
				</button>
				<button
					type="button"
					className="saveFile toolbarButton"
					onClick={onSaveAs}
				>
					<EditIcon accent="var(--icon-accent)" className="toolbarIcon" />
					<span>Farklı Kaydet</span>
				</button>
				<button type="button" className="toolbarButton" onClick={onRefresh}>
					<RefreshIcon accent="var(--icon-accent)" className="toolbarIcon" />
					<span>Yenile</span>
				</button>
				<button type="button" className="toolbarButton" onClick={onDevTools}>
					<TerminalIcon accent="var(--icon-accent)" className="toolbarIcon" />
					<span>DevTools</span>
				</button>
			</div>
			<div className="toolbarRight">
				<button
					type="button"
					className="toolbarButton"
					onClick={toggleConverter}
				>
					<ImageIcon
						accent="var(--icon-accent)"
						className="converterIcon toolbarIcon"
					/>
				</button>
				<button
					type="button"
					className="toolbarButton"
					onClick={toggleSettings}
				>
					<SettingsIcon
						accent="var(--icon-accent)"
						className="settingsIcon toolbarIcon"
					/>
				</button>
			</div>
		</div>
	);
}

export default Toolbar;
