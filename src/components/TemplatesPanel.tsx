import { useState } from "react";
import { useStore } from "../store/drafts";
import { ItemRow } from "./ItemRow";
import { NameInputForm } from "./NameInputForm";
import { SidebarPanel } from "./SidebarPanel";

export function TemplatesPanel({ className }: { className?: string }) {
  const templates = useStore((s) => s.templates);
  const current = useStore((s) => s.current);
  const setCurrentTitle = useStore((s) => s.setCurrentTitle);
  const setCurrentHtml = useStore((s) => s.setCurrentHtml);
  const saveTemplate = useStore((s) => s.saveTemplate);
  const renameTemplate = useStore((s) => s.renameTemplate);
  const deleteTemplate = useStore((s) => s.deleteTemplate);

  const [saving, setSaving] = useState(false);
  const canSave = (current.html?.trim().length ?? 0) > 0;

  return (
    <SidebarPanel
      title="Templates"
      actionLabel="+ Save current"
      actionDisabled={!canSave}
      actionTitle={canSave ? "Save current editor content as a template" : "Type something first"}
      onAction={() => setSaving(true)}
      className={className}
    >
      {saving && (
        <NameInputForm
          initial={current.title}
          placeholder="Template name"
          onSubmit={(name) => {
            saveTemplate(name, current.html);
            setSaving(false);
          }}
          onCancel={() => setSaving(false)}
        />
      )}

      {templates.length === 0 ? (
        <p className="px-1 py-2 text-[11px] leading-snug text-text-faint">
          No templates yet. Write a format you like, then hit <span className="font-mono">+ Save current</span> to reuse it later.
        </p>
      ) : (
        <ul className="flex flex-col gap-1">
          {templates.map((t) => (
            <ItemRow
              key={t.id}
              name={t.name}
              timestamp={t.createdAt}
              activateTitle="Load this template into the editor"
              onActivate={() => {
                setCurrentTitle(t.name);
                setCurrentHtml(t.html);
              }}
              onRename={(name) => renameTemplate(t.id, name)}
              onDelete={() => {
                if (confirm(`Delete template "${t.name}"?`)) deleteTemplate(t.id);
              }}
            />
          ))}
        </ul>
      )}
    </SidebarPanel>
  );
}
