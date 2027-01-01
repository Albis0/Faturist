import { useEffect, useRef, useState } from "react";
import "../styles/BaseSixtyFourConverter.css";

function BaseSixtyFourConverter({
	showToast,
}: {
	showToast: (text: string) => void;
}) {
	const [convertedImage, setConvertedImage] = useState("");
	const fileInputRef = useRef<HTMLInputElement>(null);

	// biome-ignore lint/correctness/useExhaustiveDependencies: stabil
	useEffect(() => {
		function handlPasteKeyDown(event: ClipboardEvent) {
			const file = event.clipboardData?.files[0];
			if (file?.type.startsWith("image/")) {
				readImage(file);
			}
		}
		window.addEventListener("paste", handlPasteKeyDown);
		return () => window.removeEventListener("paste", handlPasteKeyDown);
	}, []);

	function readImage(file: File) {
		const reader = new FileReader();
		reader.onload = () => {
			setConvertedImage(reader.result as string);
		};
		reader.readAsDataURL(file);
	}

	async function copyClipboard(content: string) {
		await navigator.clipboard.writeText(content);
		showToast("Base64 kopyalandı");
	}

	return (
		<div className="baseSFConverterWrapper">
			<button
				type="button"
				className="baseSFImagePreview"
				onClick={() => {
					fileInputRef?.current?.click();
				}}
				onDragOver={(event) => event.preventDefault()}
				onDrop={(event) => {
					event.preventDefault();
					const file = event.dataTransfer.files[0];
					if (file?.type.startsWith("image/")) {
						readImage(file);
					}
				}}
			>
				{!convertedImage ? (
					<span className="BaseSFInfo">
						Tıklayarak , Sürükleyerek ya da panoyu yapıştırarak görsellinizi
						seçin
					</span>
				) : (
					<img src={convertedImage} alt="base64 Content Preview" />
				)}
			</button>
			<button
				type="button"
				className="baseSFCopy"
				onClick={() => {
					copyClipboard(convertedImage);
				}}
				disabled={!convertedImage}
			>
				Kopyala
			</button>
			<div className="baseSFTextPreview">{convertedImage}</div>
			<input
				type="file"
				accept="image/*"
				ref={fileInputRef}
				onChange={(event) => {
					const file = event.target.files?.[0];

					if (file) {
						readImage(file);
					}
				}}
				hidden
			/>
		</div>
	);
}

export default BaseSixtyFourConverter;
