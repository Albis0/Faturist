import { useEffect, useState } from "react";
import transform from "../utility/transform.ts";

// ? Creates HTML from XML and XSLT

function usePreview(xmlText: string, xsltText: string) {
	const [html, setHtml] = useState("");
	const [docError, setDocError] = useState("");
	useEffect(() => {
		if (!xsltText || !xmlText) return;

		// ? Waits until typing stops for 500ms, then updates the preview
		const timerID = setTimeout(() => {
			try {
				setHtml(transform({ xmlText, xsltText }));
				setDocError("");
			} catch (error) {
				setDocError(error instanceof Error ? error.message : String(error));
			}
		}, 500);

		return () => clearTimeout(timerID);
	}, [xsltText, xmlText]);

	return { html, docError };
}

export default usePreview;
