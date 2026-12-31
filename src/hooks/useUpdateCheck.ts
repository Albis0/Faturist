import { check } from "@tauri-apps/plugin-updater";
import { useEffect } from "react";

function useUpdateCheck(showToast: (text: string, duration?: number) => void) {
	// ? checks wheter is there an update if has shows toast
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
	return;
}

export default useUpdateCheck;
