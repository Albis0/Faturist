function formatParsererror(errorElement: Element) {
	const detail = errorElement.querySelector("div")?.textContent?.trim() ?? "";
	return detail
		.split("{http://www.w3.org/1999/XSL/Transform}")
		.join("")
		.replace(/^error on line (\d+) at column (\d+):\s*/i, "$1:$2 · ")
		.replace("Unexpected closing tag:", "Kapanış etiketi hatalı:");
}
function transform({
	xmlText,
	xsltText,
}: {
	xmlText: string;
	xsltText: string;
}) {
	const parser = new DOMParser();
	const xsltDoc = parser.parseFromString(xsltText, "application/xml");
	const xmlDoc = parser.parseFromString(xmlText, "application/xml");

	const xsltError = xsltDoc.querySelector("parsererror");
	if (xsltError) {
		throw new Error(`XSLT: ${formatParsererror(xsltError)}`);
	}
	const xmlError = xmlDoc.querySelector("parsererror");
	if (xmlError) {
		throw new Error(`XML: ${formatParsererror(xmlError)}`);
	}

	const processor = new XSLTProcessor();
	processor.importStylesheet(xsltDoc);
	const resultDoc = processor.transformToDocument(xmlDoc);

	return resultDoc.documentElement.outerHTML;
}

export default transform;
