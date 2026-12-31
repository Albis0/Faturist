import { useState } from "react";
import CodeEditor from "./components/CodeEditor.tsx";
import Preview from "./components/Preview.tsx";
import PreviewNavbar from "./components/PreviewNavbar.tsx";
import Settings from "./components/Settings.tsx";
import SlidePanel from "./components/SlidePanel.tsx";
import Toast from "./components/Toast.tsx";
import Toolbar from "./components/Toolbar.tsx";
import "./App.css";
import { invoke } from "@tauri-apps/api/core";
import { Group, Panel, Separator } from "react-resizable-panels";
import BaseSixtyFourConverter from "./components/BaseSixtyFourConverter.tsx";
import useFiles from "./hooks/useFiles.ts";
import usePreview from "./hooks/usePreview.ts";
import useSettings from "./hooks/useSettings.ts";
import useSlidePanel from "./hooks/useSlidePanel.ts";
// Hook imports
import useToast from "./hooks/useToast.ts";
import useUpdateCheck from "./hooks/useUpdateCheck.ts";

function App() {
	// Hook Destruction
	const {
		isSlidePanelActive,
		slidePanelContent,
		toggleSidePanelSlide,
		toggleSettings,
		toggleConverter,
		setIsSlidePanelActive,
	} = useSlidePanel();
	const { isAutoSaveOn, setIsAutoSaveOn, theme, setTheme } = useSettings();
	const { toasts, showToast, closeToast } = useToast();
	const {
		xsltText,
		setXsltText,
		xmlText,
		setXmlText,
		onOpen,
		onOpenXml,
		onManualSave,
		onSaveAs,
	} = useFiles(showToast, isAutoSaveOn);
	const { html, docError } = usePreview(xmlText, xsltText);

	// ? checks wheter is there an update if has shows toast
	useUpdateCheck(showToast);

	// ? active right tab preview or xml editor
	const [activeTab, setActiveTab] = useState("preview");

	// ? refresh windows
	function onRefresh() {
		window.location.reload();
	}
	// ? Open DevTools
	function onDevTools() {
		return invoke<void>("open_devtools");
	}
	return (
		<div className="page-wrapper">
			<Toolbar
				onOpen={onOpen}
				onSaveAs={onSaveAs}
				onOpenXml={onOpenXml}
				toggleSettings={toggleSettings}
				onRefresh={onRefresh}
				onDevTools={onDevTools}
				toggleConverter={toggleConverter}
				onManualSave={onManualSave}
			/>

			<Group className="editor-wrapper">
				<Panel defaultSize="30" minSize="15">
					<CodeEditor text={xsltText} setText={setXsltText} theme={theme} />
				</Panel>
				<Separator className="panel-separator" />
				<Panel minSize="20">
					<div className="right-panel">
						<PreviewNavbar
							activeTab={activeTab}
							setActiveTab={setActiveTab}
							docError={docError}
						/>
						{activeTab === "preview" ? (
							<Preview html={html} docError={docError} />
						) : (
							<CodeEditor text={xmlText} setText={setXmlText} theme={theme} />
						)}
					</div>
				</Panel>
			</Group>

			{isSlidePanelActive && (
				// biome-ignore lint/a11y/noStaticElementInteractions: backdrop sadece fareyle kapatma icin, klavyede Esc var
				// biome-ignore lint/a11y/useKeyWithClickEvents: klavye ile kapatma global Esc dinleyicisinde
				<div
					className="settings-backdrop"
					onClick={() => setIsSlidePanelActive(false)}
				></div>
			)}
			<SlidePanel toggleSidePanelSlide={toggleSidePanelSlide}>
				{slidePanelContent === "settings" ? (
					<Settings
						theme={theme}
						setTheme={setTheme}
						isAutoSaveOn={isAutoSaveOn}
						setIsAutoSaveOn={setIsAutoSaveOn}
					/>
				) : (
					<BaseSixtyFourConverter showToast={showToast} />
				)}
			</SlidePanel>

			<div className="toastList">
				{toasts.map((toast) => (
					<Toast
						key={toast.id}
						text={toast.text}
						onClose={() => closeToast(toast.id)}
						duration={toast.duration}
					/>
				))}
			</div>
		</div>
	);
}

export default App;
