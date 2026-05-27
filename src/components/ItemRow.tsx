import { useState } from "react";
import { Pencil, X } from "lucide-react";
import { fmtAge } from "../lib/format";

type Props = {
  name: string;
  timestamp: number;
  onActivate: () => void;
  onRename: (next: string) => void;
  onDelete: () => void;
  activateTitle?: string;
};

export function ItemRow({ name, timestamp, onActivate, onRename, onDelete, activateTitle }: Props) {
  const [hover, setHover] = useState(false);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(name);

  return (
    <li
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className="group min-w-0 rounded border border-transparent px-2 py-1.5 text-xs hover:border-border hover:bg-bg-subtle"
    >
      <div className="flex min-w-0 items-start justify-between gap-2">
        {editing ? (
          <form
            className="flex flex-1 items-center gap-1"
            onSubmit={(e) => {
              e.preventDefault();
              onRename(draft);
              setEditing(false);
            }}
          >
            <input
              autoFocus
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              className="flex-1 rounded border border-border bg-bg px-1.5 py-0.5 font-mono text-[11px] text-text focus:border-accent focus:outline-none"
              onKeyDown={(e) => {
                if (e.key === "Escape") {
                  setDraft(name);
                  setEditing(false);
                }
              }}
            />
            <button type="submit" className="tb-btn is-active">OK</button>
          </form>
        ) : (
          <button
            type="button"
            className="min-w-0 flex-1 break-words text-left font-medium leading-snug text-text"
            onClick={onActivate}
            title={activateTitle}
          >
            {name || "Untitled"}
          </button>
        )}
        {hover && !editing && (
          <div className="flex shrink-0 items-center gap-1">
            <button
              type="button"
              className="rounded p-1 text-text-faint hover:text-text"
              onClick={(e) => {
                e.stopPropagation();
                setDraft(name);
                setEditing(true);
              }}
              title="Rename"
            >
              <Pencil size={12} />
            </button>
            <button
              type="button"
              className="rounded p-1 text-text-faint hover:text-loss"
              onClick={(e) => {
                e.stopPropagation();
                onDelete();
              }}
              title="Delete"
            >
              <X size={12} />
            </button>
          </div>
        )}
      </div>
      <div className="mt-0.5 font-mono text-[10px] text-text-faint">{fmtAge(timestamp)}</div>
    </li>
  );
}
