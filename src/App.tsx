import { message, open, save } from "@tauri-apps/plugin-dialog";
import { useEffect, useState } from "react";
import CodeEditor from "./components/CodeEditor.tsx";
import Preview from "./components/Preview.tsx";
import PreviewNavbar from "./components/PreviewNavbar.tsx";
import Settings from "./components/Settings.tsx";
import SlidePanel from "./components/SlidePanel.tsx";
import Toast from "./components/Toast.tsx";
import Toolbar from "./components/Toolbar.tsx";
import transform from "./transform.ts";
import "./App.css";
import { invoke } from "@tauri-apps/api/core";
import { getCurrentWindow } from "@tauri-apps/api/window";
import { readTextFile, writeTextFile } from "@tauri-apps/plugin-fs";
import { check } from "@tauri-apps/plugin-updater";
import { Group, Panel, Separator } from "react-resizable-panels";
import BaseSixtyFourConverter from "./components/BaseSixtyFourConverter.tsx";

function App() {
	const [theme, setTheme] = useState(localStorage.getItem("theme") ?? "dark");

	const [html, setHtml] = useState("");
	const [xmlText, setXmlText] = useState(
		sessionStorage.getItem("xmlText") ?? "",
	);
	const [xsltText, setXsltText] = useState(
		sessionStorage.getItem("xsltText") ?? "",
	);
	const [xsltPath, setXsltPath] = useState(
		sessionStorage.getItem("xsltPath") ?? "",
	);
	const [xmlPath, setXmlPath] = useState(
		sessionStorage.getItem("xmlPath") ?? "",
	);
	const [savedXml, setSavedXml] = useState(
		sessionStorage.getItem("savedXml") ?? "",
	);
	const [savedText, setSavedText] = useState(
		sessionStorage.getItem("savedText") ?? "",
	);
	const [activeTab, setActiveTab] = useState("preview");
	const isDirty = xsltText !== savedText;
	const isXmlDirty = xmlPath !== "" && xmlText !== savedXml;
	const [docError, setDocError] = useState("");
	const [isAutoSaveOn, setIsAutoSaveOn] = useState(
		localStorage.getItem("isAutoSaveOn") === "true",
	);

	const [toasts, setToasts] = useState<
		{ id: string; text: string; duration?: number }[]
	>([]);
	function showToast(text: string, duration?: number) {
		setToasts((old) => [...old, { id: crypto.randomUUID(), text, duration }]);
	}
	function closeToast(id: string) {
		setToasts((old) => old.filter((toast) => toast.id !== id));
	}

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
		document.documentElement.dataset.theme = theme;
	}, [theme]);

	useEffect(() => {
		sessionStorage.setItem("xsltText", xsltText);
		sessionStorage.setItem("xsltPath", xsltPath);
		sessionStorage.setItem("savedText", savedText);
		sessionStorage.setItem("xmlText", xmlText);
		sessionStorage.setItem("xmlPath", xmlPath);
		sessionStorage.setItem("savedXml", savedXml);
		localStorage.setItem("theme", theme);
		localStorage.setItem("isAutoSaveOn", String(isAutoSaveOn));
	}, [
		xsltText,
		xsltPath,
		savedText,
		xmlText,
		xmlPath,
		savedXml,
		theme,
		isAutoSaveOn,
	]);
	// biome-ignore lint/correctness/useExhaustiveDependencies: update check runs only once on start
	useEffect(() => {
		async function checkUpdate() {
			try {
				// check
				const update = await check();

				// if its up to date
				if (update === null) {
					return;
				}

				showToast("Güncelleme Mevcut Ayarlardan Güncelleyiniz", 10000);
			} catch (error) {
				console.error(error);
			}
		}
		checkUpdate();
	}, []);

	useEffect(() => {
		async function fetchTemplate() {
			if (sessionStorage.getItem("xmlText")) return;
			const response = await fetch("/fatura.xml");
			setXmlText(await response.text());
		}
		fetchTemplate();
	}, []);

	// biome-ignore lint/correctness/useExhaustiveDependencies: texts restart the debounce timer, onSave is intentionally omitted
	useEffect(() => {
		if (!isAutoSaveOn) return;
		if (!isDirty && !isXmlDirty) return;
		if (!xsltPath) return;

		const timerID = setTimeout(() => {
			onSave();
		}, 1200);
		return () => clearTimeout(timerID);
	}, [isAutoSaveOn, isDirty, xsltPath, isXmlDirty, xsltText, xmlText]);

	useEffect(() => {
		if (!xsltText || !xmlText) return;

		const timerID = setTimeout(() => {
			try {
				setHtml(transform({ xmlText, xsltText }));
				setDocError("");
			} catch (error) {
				setDocError(error instanceof Error ? error.message : String(error));
			}
		}, 500);

		return () => clearTimeout(timerID);
	}, [xsltText, xmlText]);

	useEffect(() => {
		function handleKeyDown(event: KeyboardEvent) {
			if (event.ctrlKey && event.key === "s") {
				event.preventDefault();
				onManualSave();
			}
		}
		window.addEventListener("keydown", handleKeyDown);
		return () => window.removeEventListener("keydown", handleKeyDown);
		// biome-ignore lint/correctness/useExhaustiveDependencies: re-subscribing every render is cheap, useCallback later
	}, [onManualSave]);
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

	useEffect(() => {
		const unlistenPromise = getCurrentWindow().onCloseRequested(
			async (event) => {
				if (!isDirty && !isXmlDirty) return;

				event.preventDefault();

				const answer = await message("Kaydedilmemiş değişiklikler var", {
					title: "Faturist",
					kind: "warning",
					buttons: { yes: "Kaydet", no: "Kaydetme", cancel: "Vazgeç" },
				});
				if (answer === "Kaydet") {
					if (!xsltPath) {
						await onSaveAs();
						return;
					}
					await onSave();
					await getCurrentWindow().destroy();
				}

				if (answer === "Kaydetme") {
					await getCurrentWindow().destroy();
				}
			},
		);

		return () => {
			unlistenPromise.then((unlisten) => unlisten());
		};
		// biome-ignore lint/correctness/useExhaustiveDependencies: re-subscribing every render is cheap, useCallback later
	}, [isDirty, isXmlDirty, xsltPath, onSave, onSaveAs]);

	// toolbar left side icons
	async function onOpen() {
		const filePath = await open({
			multiple: false,
			filters: [
				{
					name: "fatura",
					extensions: ["xslt", "xsl"],
				},
			],
		});

		if (!filePath) return;

		const file = await readTextFile(filePath);
		setXsltText(file);
		setXsltPath(filePath);
		setSavedText(file);
	}
	async function onSave() {
		if (!xsltPath) {
			await onSaveAs();
			return;
		}
		await writeTextFile(xsltPath, xsltText);
		setSavedText(xsltText);

		if (xmlPath !== "") {
			await writeTextFile(xmlPath, xmlText);
			setSavedXml(xmlText);
		}
	}
	async function onManualSave() {
		await onSave();
		if (xsltPath) showToast("Kaydedildi");
	}
	async function onSaveAs() {
		const newPath = await save({
			filters: [{ name: "fatura", extensions: ["xslt", "xsl"] }],
		});

		if (!newPath) return;

		await writeTextFile(newPath, xsltText);
		setXsltPath(newPath);
		setSavedText(xsltText);
		showToast("Farklı Kaydedildi");
	}
	async function onOpenXml() {
		const xmlFilePath = await open({
			multiple: false,
			filters: [
				{
					name: "data",
					extensions: ["xml"],
				},
			],
		});

		if (!xmlFilePath) return;

		const xmlFile = await readTextFile(xmlFilePath);
		setXmlText(xmlFile);
		setXmlPath(xmlFilePath);
		setSavedXml(xmlFile);
	}
	function onRefresh() {
		window.location.reload();
	}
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
