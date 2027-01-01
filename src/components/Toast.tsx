import { useEffect, useState } from "react";
import "../styles/Toast.css";
import { CheckIcon } from "mikon-icons/kiri";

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
			<CheckIcon accent="var(--icon-accent)" />
			{text}
		</div>
	);
}

export default Toast;
