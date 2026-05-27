import { useState } from "react";
import { useStore } from "../store/drafts";
import { ItemRow } from "./ItemRow";
import { NameInputForm } from "./NameInputForm";
import { SidebarPanel } from "./SidebarPanel";

export function DraftsSidebar({ className }: { className?: string }) {
  const drafts = useStore((s) => s.drafts);
  const current = useStore((s) => s.current);
  const loadDraft = useStore((s) => s.loadDraft);
  const renameDraft = useStore((s) => s.renameDraft);
  const deleteDraft = useStore((s) => s.deleteDraft);
  const saveCurrentAsDraft = useStore((s) => s.saveCurrentAsDraft);

  const [saving, setSaving] = useState(false);
  const canSave = (current.html?.trim().length ?? 0) > 0;

  return (
    <SidebarPanel
      title="Drafts"
      actionLabel="+ Save current"
      actionDisabled={!canSave}
      actionTitle={canSave ? "Snapshot the current editor content" : "Type something first"}
      onAction={() => setSaving(true)}
      className={className}
    >
      {saving && (
        <NameInputForm
          initial={current.title}
          placeholder="Draft name"
          onSubmit={(name) => {
            saveCurrentAsDraft(name);
            setSaving(false);
          }}
          onCancel={() => setSaving(false)}
        />
      )}

      {drafts.length === 0 ? (
        <p className="px-1 py-2 text-[11px] leading-snug text-text-faint">
          No saved drafts. The editor content above is auto-saved to your browser. Hit <span className="font-mono">+ Save current</span> to snapshot it under a name.
        </p>
      ) : (
        <ul className="flex flex-col gap-1">
          {drafts.map((d) => (
            <ItemRow
              key={d.id}
              name={d.title}
              timestamp={d.savedAt}
              activateTitle="Load into editor (replaces current content)"
              onActivate={() => loadDraft(d.id)}
              onRename={(name) => renameDraft(d.id, name)}
              onDelete={() => {
                if (confirm(`Delete "${d.title || "Untitled"}"? This can't be undone.`)) {
                  deleteDraft(d.id);
                }
              }}
            />
          ))}
        </ul>
      )}
    </SidebarPanel>
  );
}
