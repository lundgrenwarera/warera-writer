import { useEffect, useState } from "react";
import { useEditor, EditorContent, type Editor } from "@tiptap/react";
import { makeExtensions } from "../lib/editor-extensions";
import { looksLikeMarkdown, markdownToHtml } from "../lib/markdown";

type Props = {
  initialHtml: string;
  onChange: (html: string) => void;
  onEditor: (editor: Editor | null) => void;
};

export const CUSTOM_DRAG_MIME = "text/x-image-url";

export function EditorView({ initialHtml, onChange, onEditor }: Props) {
  const editor = useEditor({
    extensions: makeExtensions({
      placeholder: "Start writing… type / for markdown shortcuts or use the toolbar.",
    }),
    content: initialHtml,
    onUpdate: ({ editor }) => onChange(editor.getHTML()),
    editorProps: {
      attributes: {
        class: "ProseMirror tiptap-block prose-none",
        spellcheck: "true",
      },
      handlePaste(_view, event) {
        const clipboard = event.clipboardData;
        if (!clipboard) return false;
        const html = clipboard.getData("text/html");
        if (html && html.trim()) return false;
        const text = clipboard.getData("text/plain");
        if (!text || !looksLikeMarkdown(text)) return false;
        event.preventDefault();
        const converted = markdownToHtml(text);
        editor?.chain().focus().insertContent(converted, { parseOptions: { preserveWhitespace: false } }).run();
        return true;
      },
      handleDrop(view, event) {
        const url = event.dataTransfer?.getData(CUSTOM_DRAG_MIME);
        if (!url) return false;
        event.preventDefault();
        const coords = { left: (event as DragEvent).clientX, top: (event as DragEvent).clientY };
        const pos = view.posAtCoords(coords);
        const node = view.state.schema.nodes.image.create({ src: url });
        const tr = pos
          ? view.state.tr.insert(pos.pos, node)
          : view.state.tr.replaceSelectionWith(node);
        view.dispatch(tr);
        return true;
      },
    },
  });

  useEffect(() => {
    onEditor(editor);
    return () => onEditor(null);
  }, [editor, onEditor]);

  const [dragOver, setDragOver] = useState(false);

  function onDragOver(e: React.DragEvent) {
    if (!e.dataTransfer.types.includes(CUSTOM_DRAG_MIME)) return;
    e.preventDefault();
    setDragOver(true);
  }
  function onDragLeave() {
    setDragOver(false);
  }
  function onDrop() {
    setDragOver(false);
  }

  return (
    <div
      className={`tactical-panel editor-drop-target flex min-h-0 flex-1 flex-col overflow-hidden rounded-sm ${dragOver ? "is-dragover" : ""}`}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
    >
      <EditorContent editor={editor} className="min-h-0 flex-1 overflow-y-auto px-5 py-4 sm:px-7 sm:py-5" />
    </div>
  );
}
