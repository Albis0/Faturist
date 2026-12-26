import xmlPlugin from "@prettier/plugin-xml";
import * as prettier from "prettier/standalone";

export default async function formatXml(text: string) {
	return await prettier.format(text, {
		parser: "xml",
		plugins: [xmlPlugin],
		xmlWhitespaceSensitivity: "preserve",
		useTabs: true,
		printWidth: 120,
	});
}
