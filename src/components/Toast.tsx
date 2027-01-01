import { useEffect, useState } from "react";
import "../styles/Toast.css";
import { CheckIcon, CloseIcon, InfoIcon, WarningIcon } from "mikon-icons/kiri";

function Toast({
	text,
	onClose,
	duration = 2000,
	type = "success",
}: {
	text: string;
	onClose: () => void;
	duration?: number;
	type?: string;
}) {
	const [isToastOff, setIsToastOff] = useState(false);

	useEffect(() => {
		const timerID = setTimeout(() => setIsToastOff(true), duration);
		return () => clearTimeout(timerID);
	}, [duration]);
	return (
		<div
			className={`toastWrapper  ${isToastOff ? "toastOff" : ""}`}
			onAnimationEnd={() => {
				isToastOff && onClose();
			}}
		>
			{type === "success" && <CheckIcon accent={`var(--${type})`} />}
			{type === "error" && <CloseIcon accent={`var(--${type})`} />}
			{type === "info" && <InfoIcon accent={`var(--${type})`} />}
			{type === "warning" && <WarningIcon accent={`var(--${type})`} />}
			{text}
		</div>
	);
}

export default Toast;
