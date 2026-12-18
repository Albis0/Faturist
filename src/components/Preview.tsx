import "../styles/preview.css";

function Preview({ html, docError }: { html: string; docError: string }) {
	return (
		<div className="preview-wrapper">
			<iframe title="html" srcDoc={html} className="preview-iframe"></iframe>
			{docError !== "" && (
				<div className="preview-error-wrapper">
					<div className="preview-error">
						Derleme hatası sebebiyle Önizleme görüntülenemiyor
					</div>
				</div>
			)}
		</div>
	);
}

export default Preview;
