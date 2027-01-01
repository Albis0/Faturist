// ? Shows Toasts

import { useState } from "react";

export type ToastOption = {
	type?: "success" | "error" | "warning" | "info";
	duration?: number;
};

function useToast() {
	// toast stack array
	const [toasts, setToasts] = useState<
		{ id: string; text: string; duration?: number; type?: string }[]
	>([]);

	// stacks and shows toasts
	function showToast(text: string, option: ToastOption = {}) {
		setToasts((old) => [...old, { id: crypto.randomUUID(), text, ...option }]);
	}

	// removes the toast with this id
	function closeToast(id: string) {
		setToasts((old) => old.filter((toast) => toast.id !== id));
	}

	return { toasts, showToast, closeToast };
}

export default useToast;
