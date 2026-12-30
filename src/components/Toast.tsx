import { useEffect, useState } from "react";
import "../styles/Toast.css";
import { CheckmarkCircle16Filled } from "@fluentui/react-icons";

function Toast({
	text,
	onClose,
	duration = 2000,
}: {
	text: string;
	onClose: () => void;
	duration?: number;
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
			<CheckmarkCircle16Filled />
			{text}
		</div>
	);
}

export default Toast;
