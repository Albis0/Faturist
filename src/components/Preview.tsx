import "../styles/preview.css";

function Preview({ html, docError }: { html: string; docError: string }) {
	return (
		<div className="previewWrapper">
			<iframe title="html" srcDoc={html} className="previewIframe"></iframe>
			{docError !== "" && (
				<div className="previewErrorWrapper">
					<div className="previewError">
						Derleme hatası sebebiyle Önizleme görüntülenemiyor
					</div>
				</div>
			)}
		</div>
	);
}

export default Preview;
