import { useState } from "react";
import { clsx } from "clsx";
import { X } from "lucide-react";
import type { Editor } from "@tiptap/react";
import { useStore, type LibraryImage } from "../store/drafts";
import { parseImageUrl } from "../lib/imgur";
import { CUSTOM_DRAG_MIME } from "./Editor";

type LibraryProps = {
  editor: Editor | null;
  className?: string;
  onInsert?: () => void;
};

export function ImageLibrary({ editor, className, onInsert }: LibraryProps) {
  const images = useStore((s) => s.images);
  const addImage = useStore((s) => s.addImage);
  const removeImage = useStore((s) => s.removeImage);

  const [input, setInput] = useState("");
  const [error, setError] = useState<string | null>(null);

  function handleAdd(raw: string) {
    setError(null);
    const parsed = parseImageUrl(raw);
    if (parsed.kind === "direct") {
      const ok = addImage(parsed.url);
      if (!ok) setError("Already in your library.");
      setInput("");
      return;
    }
    setError(parsed.reason);
  }

  return (
    <section className={clsx("tactical-panel flex flex-col rounded-sm", className)}>
      <header className="flex shrink-0 items-center justify-between px-3 pt-3">
        <h2 className="bracket-heading text-xs text-text">Image library</h2>
        <span className="font-mono text-[10px] text-text-faint">{images.length}</span>
      </header>

      <div className="shrink-0 px-3 pt-2">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleAdd(input);
          }}
          className="flex gap-1"
        >
          <input
            type="url"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="paste image URL"
            className="flex-1 rounded border border-border bg-bg px-2 py-1 font-mono text-[11px] text-text focus:border-accent focus:outline-none"
          />
          <button type="submit" className="tb-btn is-active" title="Add image">+</button>
        </form>
        {error && <p className="mt-1.5 text-[11px] text-loss">{error}</p>}
        <p className="mt-1.5 text-[10px] leading-snug text-text-faint">
          Hosts: imgur, giphy, tenor, cloudinary, postimages, postimg, imgbb, imagebam. Click a thumbnail to insert, drag to drop anywhere in the editor.
        </p>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto px-3 pb-3 pt-2">
        {images.length === 0 ? (
          <p className="px-1 py-3 text-[11px] text-text-faint">No images yet.</p>
        ) : (
          <div className="grid grid-cols-3 gap-1.5">
            {images.map((img) => (
              <Thumb
                key={img.id}
                image={img}
                editor={editor}
                onInsert={onInsert}
                onRemove={() => removeImage(img.id)}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function Thumb({
  image,
  editor,
  onInsert,
  onRemove,
}: {
  image: LibraryImage;
  editor: Editor | null;
  onInsert?: () => void;
  onRemove: () => void;
}) {
  function onClick() {
    if (!editor) return;
    editor.chain().focus().setImage({ src: image.url }).run();
    onInsert?.();
  }
  function onDragStart(e: React.DragEvent) {
    e.dataTransfer.setData(CUSTOM_DRAG_MIME, image.url);
    e.dataTransfer.effectAllowed = "copy";
  }
  return (
    <div
      className="img-tile"
      draggable
      onClick={onClick}
      onDragStart={onDragStart}
      title="Click to insert · Drag into editor"
    >
      <img src={image.url} alt="" loading="lazy" />
      <button
        type="button"
        className="img-remove"
        onClick={(e) => {
          e.stopPropagation();
          onRemove();
        }}
        title="Remove from library"
      >
        <X size={11} />
      </button>
    </div>
  );
}
