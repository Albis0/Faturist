import { check } from "@tauri-apps/plugin-updater";
import { useEffect } from "react";
import type { ToastOption } from "./useToast";

// ? Checks for an update when the app starts

function useUpdateCheck(
	showToast: (text: string, option?: ToastOption) => void,
) {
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

				showToast("Güncelleme Mevcut Ayarlardan Güncelleyiniz", {
					type: "info",
					duration: 10000,
				});
			} catch (error) {
				console.error(error);
			}
		}
		checkUpdate();
	}, []);
}

export default useUpdateCheck;
