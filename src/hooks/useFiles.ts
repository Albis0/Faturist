import { getCurrentWindow } from "@tauri-apps/api/window";
import { message, open, save } from "@tauri-apps/plugin-dialog";
import { readTextFile, writeTextFile } from "@tauri-apps/plugin-fs";
import { useEffect, useState } from "react";
import type { ToastOption } from "./useToast";

// ? Opens and Saves files , warn before closing with unsaved changes

function useFiles(
	showToast: (text: string, option?: ToastOption) => void,
	isAutoSaveOn: boolean,
) {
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

	// ? are there unsaved changes?
	const isDirty = xsltText !== savedText;
	const isXmlDirty = xmlPath !== "" && xmlText !== savedXml;

	// ? Keeps the text and file paths when the page reloads
	useEffect(() => {
		sessionStorage.setItem("xsltText", xsltText);
		sessionStorage.setItem("xsltPath", xsltPath);
		sessionStorage.setItem("savedText", savedText);
		sessionStorage.setItem("xmlText", xmlText);
		sessionStorage.setItem("xmlPath", xmlPath);
		sessionStorage.setItem("savedXml", savedXml);
	}, [xsltText, xsltPath, savedText, xmlText, xmlPath, savedXml]);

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

		// ? Autosaves 1.2 seconds after typing stops
		const timerID = setTimeout(() => {
			onSave();
		}, 1200);
		return () => clearTimeout(timerID);
	}, [isAutoSaveOn, isDirty, xsltPath, isXmlDirty, xsltText, xmlText]);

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

	// ? File functions used by the toolbar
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

	return {
		xsltText,
		setXsltText,
		xmlText,
		setXmlText,
		onOpen,
		onOpenXml,
		onManualSave,
		onSaveAs,
	};
}

export default useFiles;
