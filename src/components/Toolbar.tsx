import { useEffect, useState } from "react";
import { clsx } from "clsx";
import type { Editor } from "@tiptap/react";
import {
  Bold, Italic, Underline as UnderlineIcon, Strikethrough,
  Code, Code2, Quote, Minus,
  List, ListOrdered,
  AlignLeft, AlignCenter, AlignRight,
  Link as LinkIcon, Image as ImageIcon, Youtube, Music2,
  Undo2, Redo2,
} from "lucide-react";

type Props = { editor: Editor | null };

type FontOpt = { label: string; value: string | null } | { divider: true };
const FONTS: FontOpt[] = [
  { label: "Default", value: null },
  { label: "Arial", value: "Arial, sans-serif" },
  { label: "Helvetica", value: "Helvetica, Arial, sans-serif" },
  { label: "Times New Roman", value: "\"Times New Roman\", Times, serif" },
  { label: "Courier New", value: "\"Courier New\", Courier, monospace" },
  { label: "Georgia", value: "Georgia, serif" },
  { label: "Verdana", value: "Verdana, Geneva, sans-serif" },
  { label: "Monospace", value: "monospace" },
  { divider: true },
  { label: "Caesar Dressing", value: "\"Caesar Dressing\", system-ui" },
  { label: "Kode Mono", value: "\"Kode Mono\", monospace" },
  { label: "Lacquer", value: "\"Lacquer\", system-ui" },
  { label: "Pixelify Sans", value: "\"Pixelify Sans\", sans-serif" },
  { label: "Skranji", value: "\"Skranji\", system-ui" },
  { label: "Texturina", value: "\"Texturina\", serif" },
  { label: "Tiny5", value: "\"Tiny5\", sans-serif" },
];

export function Toolbar({ editor }: Props) {
  const [linkOpen, setLinkOpen] = useState(false);
  const [imageOpen, setImageOpen] = useState(false);
  const [ytOpen, setYtOpen] = useState(false);
  const [tikTokOpen, setTikTokOpen] = useState(false);

  useEditorTick(editor);

  if (!editor) {
    return <div className="flex h-[44px] items-center px-2 text-xs text-text-faint">Loading editor…</div>;
  }

  const Btn = (props: {
    onClick: () => void;
    active?: boolean;
    disabled?: boolean;
    title: string;
    children: React.ReactNode;
  }) => (
    <button
      type="button"
      className={clsx("tb-btn", props.active && "is-active")}
      onMouseDown={(e) => e.preventDefault()}
      onClick={props.onClick}
      disabled={props.disabled}
      title={props.title}
      aria-label={props.title}
    >
      {props.children}
    </button>
  );

  const currentFont = (editor.getAttributes("textStyle").fontFamily as string | undefined) ?? "";

  return (
    <div className="tactical-panel rounded-sm p-2">
      <div className="flex flex-wrap items-center gap-2">
        <div className="tb-group" aria-label="Block type">
          <Btn title="Paragraph" active={editor.isActive("paragraph") && !editor.isActive("heading")} onClick={() => editor.chain().focus().setParagraph().run()}>
            <span className="font-mono text-[11px]">P</span>
          </Btn>
          <Btn title="Heading 1" active={editor.isActive("heading", { level: 1 })} onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}>
            <span className="font-mono text-[11px]">H1</span>
          </Btn>
          <Btn title="Heading 2" active={editor.isActive("heading", { level: 2 })} onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}>
            <span className="font-mono text-[11px]">H2</span>
          </Btn>
          <Btn title="Heading 3" active={editor.isActive("heading", { level: 3 })} onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}>
            <span className="font-mono text-[11px]">H3</span>
          </Btn>
        </div>

        <div className="tb-group" aria-label="Text formatting">
          <Btn title="Bold (⌘B)" active={editor.isActive("bold")} onClick={() => editor.chain().focus().toggleBold().run()}>
            <Bold size={14} />
          </Btn>
          <Btn title="Italic (⌘I)" active={editor.isActive("italic")} onClick={() => editor.chain().focus().toggleItalic().run()}>
            <Italic size={14} />
          </Btn>
          <Btn title="Underline (⌘U)" active={editor.isActive("underline")} onClick={() => editor.chain().focus().toggleUnderline().run()}>
            <UnderlineIcon size={14} />
          </Btn>
          <Btn title="Strikethrough" active={editor.isActive("strike")} onClick={() => editor.chain().focus().toggleStrike().run()}>
            <Strikethrough size={14} />
          </Btn>
          <Btn title="Inline code" active={editor.isActive("code")} onClick={() => editor.chain().focus().toggleCode().run()}>
            <Code size={14} />
          </Btn>
        </div>

        <div className="tb-group" aria-label="Font">
          <select
            className="tb-select"
            value={currentFont}
            onMouseDown={(e) => e.preventDefault()}
            onChange={(e) => {
              const v = e.target.value;
              if (!v) editor.chain().focus().unsetFontFamily().run();
              else editor.chain().focus().setFontFamily(v).run();
            }}
            title="Font family"
          >
            {FONTS.map((f, i) => {
              if ("divider" in f) return <option key={`d${i}`} disabled>──────</option>;
              return (
                <option key={f.label} value={f.value ?? ""} style={{ fontFamily: f.value ?? undefined }}>
                  {f.label}
                </option>
              );
            })}
          </select>
        </div>

        <div className="tb-group" aria-label="Alignment">
          <Btn title="Align left" active={isAlignActive(editor, "left")} onClick={() => setAlign(editor, "left")}>
            <AlignLeft size={14} />
          </Btn>
          <Btn title="Align center" active={isAlignActive(editor, "center")} onClick={() => setAlign(editor, "center")}>
            <AlignCenter size={14} />
          </Btn>
          <Btn title="Align right" active={isAlignActive(editor, "right")} onClick={() => setAlign(editor, "right")}>
            <AlignRight size={14} />
          </Btn>
        </div>

        <div className="tb-group" aria-label="Lists and blocks">
          <Btn title="Bulleted list" active={editor.isActive("bulletList")} onClick={() => editor.chain().focus().toggleBulletList().run()}>
            <List size={14} />
          </Btn>
          <Btn title="Numbered list" active={editor.isActive("orderedList")} onClick={() => editor.chain().focus().toggleOrderedList().run()}>
            <ListOrdered size={14} />
          </Btn>
          <Btn title="Quote" active={editor.isActive("blockquote")} onClick={() => editor.chain().focus().toggleBlockquote().run()}>
            <Quote size={14} />
          </Btn>
          <Btn title="Code block" active={editor.isActive("codeBlock")} onClick={() => editor.chain().focus().toggleCodeBlock().run()}>
            <Code2 size={14} />
          </Btn>
          <Btn title="Horizontal rule" onClick={() => editor.chain().focus().setHorizontalRule().run()}>
            <Minus size={14} />
          </Btn>
        </div>

        <div className="tb-group" aria-label="Insert">
          <Btn title="Insert link" active={editor.isActive("link")} onClick={() => setLinkOpen(true)}>
            <LinkIcon size={14} />
          </Btn>
          <Btn title="Insert image" onClick={() => setImageOpen(true)}>
            <ImageIcon size={14} />
          </Btn>
          <Btn title="Insert YouTube video" onClick={() => setYtOpen(true)}>
            <Youtube size={14} />
          </Btn>
          <Btn title="Insert TikTok video" onClick={() => setTikTokOpen(true)}>
            <Music2 size={14} />
          </Btn>
        </div>

        <div className="tb-group" aria-label="History">
          <Btn title="Undo (⌘Z)" disabled={!editor.can().undo()} onClick={() => editor.chain().focus().undo().run()}>
            <Undo2 size={14} />
            <span className="ml-1 font-mono text-[11px]">undo</span>
          </Btn>
          <Btn title="Redo (⇧⌘Z)" disabled={!editor.can().redo()} onClick={() => editor.chain().focus().redo().run()}>
            <Redo2 size={14} />
            <span className="ml-1 font-mono text-[11px]">redo</span>
          </Btn>
        </div>
      </div>

      {linkOpen && (
        <PromptRow
          label="Link URL"
          placeholder="https://example.com"
          initial={editor.getAttributes("link").href ?? ""}
          onCancel={() => setLinkOpen(false)}
          extraButton={
            editor.isActive("link")
              ? { label: "Remove", onClick: () => { editor.chain().focus().unsetLink().run(); setLinkOpen(false); } }
              : null
          }
          onSubmit={(v) => {
            if (!v) editor.chain().focus().unsetLink().run();
            else editor.chain().focus().extendMarkRange("link").setLink({ href: v }).run();
            setLinkOpen(false);
          }}
        />
      )}
      {imageOpen && (
        <PromptRow
          label="Image URL"
          placeholder="https://i.imgur.com/abc.png"
          onCancel={() => setImageOpen(false)}
          onSubmit={(v) => {
            if (v) editor.chain().focus().setImage({ src: v }).run();
            setImageOpen(false);
          }}
        />
      )}
      {ytOpen && (
        <PromptRow
          label="YouTube URL"
          placeholder="https://www.youtube.com/watch?v=…"
          onCancel={() => setYtOpen(false)}
          onSubmit={(v) => {
            if (v) editor.commands.setYoutubeVideo({ src: v });
            setYtOpen(false);
          }}
        />
      )}
      {tikTokOpen && (
        <PromptRow
          label="TikTok URL"
          placeholder="https://www.tiktok.com/@user/video/…"
          onCancel={() => setTikTokOpen(false)}
          onSubmit={(v) => {
            if (v) {
              const html = `<p class="tiptap-block"><a class="tiptap-link" target="_blank" rel="noopener noreferrer nofollow" href="${escapeAttr(v)}">${escapeHtml(v)}</a></p>`;
              editor.chain().focus().insertContent(html).run();
            }
            setTikTokOpen(false);
          }}
        />
      )}
    </div>
  );
}

function PromptRow({
  label,
  placeholder,
  initial,
  onCancel,
  onSubmit,
  extraButton,
}: {
  label: string;
  placeholder: string;
  initial?: string;
  onCancel: () => void;
  onSubmit: (value: string) => void;
  extraButton?: { label: string; onClick: () => void } | null;
}) {
  const [value, setValue] = useState(initial ?? "");
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(value.trim());
      }}
      className="mt-2 flex items-center gap-2 border-t border-border pt-2"
    >
      <span className="label">{label}</span>
      <input
        autoFocus
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        className="flex-1 rounded border border-border bg-bg px-2 py-1 font-mono text-xs text-text focus:border-accent focus:outline-none"
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            e.preventDefault();
            onCancel();
          }
        }}
      />
      <button type="submit" className="tb-btn is-active">OK</button>
      {extraButton && (
        <button type="button" className="tb-btn" onClick={extraButton.onClick}>
          {extraButton.label}
        </button>
      )}
      <button type="button" className="tb-btn" onClick={onCancel}>✕</button>
    </form>
  );
}

function escapeAttr(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
}
function escapeHtml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function useEditorTick(editor: Editor | null) {
  const [, setTick] = useState(0);
  useEffect(() => {
    if (!editor) return;
    const update = () => setTick((n) => n + 1);
    editor.on("selectionUpdate", update);
    editor.on("transaction", update);
    return () => {
      editor.off("selectionUpdate", update);
      editor.off("transaction", update);
    };
  }, [editor]);
}

function setAlign(editor: Editor, align: "left" | "center" | "right") {
  if (editor.isActive("image")) {
    editor.chain().focus().updateAttributes("image", { textAlign: align }).run();
  } else {
    editor.chain().focus().setTextAlign(align).run();
  }
}

function isAlignActive(editor: Editor, align: "left" | "center" | "right"): boolean {
  if (editor.isActive("image")) {
    return editor.getAttributes("image").textAlign === align;
  }
  return editor.isActive({ textAlign: align });
}
