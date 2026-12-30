import { useEffect, useState } from "react";
import "../styles/Toast.css";
import { CheckmarkCircle16Filled } from "@fluentui/react-icons";

function Toast({ text, onClose }: { text: string; onClose: () => void }) {
	const [isToastOff, setIsToastOff] = useState(false);

	useEffect(() => {
		const timerID = setTimeout(() => setIsToastOff(true), 2000);
		return () => clearTimeout(timerID);
	}, []);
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
