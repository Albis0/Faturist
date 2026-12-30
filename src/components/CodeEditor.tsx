import "../styles/code-editor.css";
import { Editor } from "@monaco-editor/react";
import formatXml from "../utility/formatXml";

function CodeEditor({
	text,
	setText,
	theme,
}: {
	text: string;
	setText: (next: string) => void;
	theme: string;
}) {
	return (
		<div className="code-editor">
			<Editor
				language="xml"
				theme={theme === "dark" ? "vs-dark" : "vs"}
				height={"100%"}
				options={{
					scrollBeyondLastLine: false,
					scrollbar: {
						horizontal: "visible",
						horizontalHasArrows: true,
						horizontalScrollbarSize: 20,
						horizontalSliderSize: 20,
						arrowSize: 20,
					},
				}}
				value={text}
				onChange={(next) => setText(next ?? "")}
				onMount={(editor, monaco) => {
					editor.addAction({
						id: "faturist.find",
						label: "Bul",
						contextMenuGroupId: "9_cutcopypaste",
						contextMenuOrder: 5,
						run: () => editor.getAction("actions.find")?.run(),
					});
					editor.addAction({
						id: "faturist.format",
						label: "Format",
						contextMenuGroupId: "9_cutcopypaste",
						contextMenuOrder: 5,
						keybindings: [
							monaco.KeyMod.Alt | monaco.KeyMod.Shift | monaco.KeyCode.KeyF,
						],
						run: async () => {
							const model = editor.getModel();
							if (!model) return;
							const formatted = await formatXml(model.getValue());
							editor.executeEdits("prettier", [
								{
									range: model.getFullModelRange(),
									text: formatted,
								},
							]);
						},
					});
				}}
			/>
		</div>
	);
}

export default CodeEditor;
