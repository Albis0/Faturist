// ? Shows Toasts

import { useState } from "react";

function useToast() {
	// toast stack array
	const [toasts, setToasts] = useState<
		{ id: string; text: string; duration?: number }[]
	>([]);

	// stacks and shows toasts
	function showToast(text: string, duration?: number) {
		setToasts((old) => [...old, { id: crypto.randomUUID(), text, duration }]);
	}

	// removes the toast with this id
	function closeToast(id: string) {
		setToasts((old) => old.filter((toast) => toast.id !== id));
	}

	return { toasts, showToast, closeToast };
}

export default useToast;
