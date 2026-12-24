import {
	WeatherMoon20Filled,
	WeatherSunny20Filled,
} from "@fluentui/react-icons";
import { flushSync } from "react-dom";
import "../styles/settings.css";
import { relaunch } from "@tauri-apps/plugin-process";
import { check } from "@tauri-apps/plugin-updater";
import { useState } from "react";

function Settings({
	toggleClassName,
	theme,
	setTheme,
	isAutoSaveOn,
	setIsAutoSaveOn,
}: {
	toggleClassName: string;
	theme: string;
	setTheme: (next: string) => void;
	isAutoSaveOn: boolean;
	setIsAutoSaveOn: (next: boolean) => void;
}) {
	const [updateStatus, setUpdateStatus] = useState("Kontrol Et");

	function changeTheme() {
		const next = theme === "dark" ? "light" : "dark";
		if (!document.startViewTransition) {
			setTheme(next);
			return;
		}
		document.startViewTransition(() => {
			flushSync(() => setTheme(next));
		});
	}

	async function checkUpdate() {
		try {
			// check
			setUpdateStatus("Kontrol Ediliyor");
			const update = await check();

			// if its up to date
			if (update === null) {
				setUpdateStatus("Güncel");
				return;
			}

			// if has update
			setUpdateStatus("İndiriliyor");
			await update.downloadAndInstall();
			await relaunch();
		} catch (error) {
			console.error(error);
			setUpdateStatus("Kontrol Edilemedi");
		}
	}
	return (
		<div className={`settings-wrapper  ${toggleClassName} `}>
			<div className="settings-nav">
				<a
					href="https://github.com/Albis0/Faturist"
					target="_blank"
					rel="noopener"
                    className="gh-text"
				>
					Github Page
				</a>
				<div className="theme-wrapper">
					{theme === "dark" ? (
						<WeatherMoon20Filled onClick={changeTheme} />
					) : (
						<WeatherSunny20Filled onClick={changeTheme} />
					)}
				</div>
			</div>
			<div className="settings-content">
				<div className="version-wrapper">
					<span> Versiyon </span>
					<button
						type="button"
						className="version-check-button"
						onClick={checkUpdate}
						disabled={
							updateStatus === "Kontrol Ediliyor" ||
							updateStatus === "İndiriliyor"
						}
					>
						{updateStatus}
					</button>
				</div>
				<div className="autosave-wrapper">
					<span>Auto Save</span>
					<button
						type="button"
						role="switch"
						aria-checked={isAutoSaveOn}
						className={"switch"}
						onClick={() => {
							setIsAutoSaveOn(!isAutoSaveOn);
						}}
					>
						<span className={`switch-knob  ${isAutoSaveOn ? "on" : ""}`} />
					</button>
				</div>
			</div>
		</div>
	);
}
export default Settings;
