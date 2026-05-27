import { useEffect, useRef, useState } from "react";
import type { Editor } from "@tiptap/react";
import { FileText, Layout, Image as ImageIcon } from "lucide-react";
import { ThemeToggle } from "./components/ThemeToggle";
import { EditorView } from "./components/Editor";
import { Toolbar } from "./components/Toolbar";
import { DraftsSidebar } from "./components/DraftsSidebar";
import { ImageLibrary } from "./components/ImageLibrary";
import { TemplatesPanel } from "./components/TemplatesPanel";
import { MobileDrawer } from "./components/MobileDrawer";
import { useStore } from "./store/drafts";

type DrawerKey = "drafts" | "templates" | "images" | null;

export function App() {
  const current = useStore((s) => s.current);
  const setCurrentTitle = useStore((s) => s.setCurrentTitle);
  const setCurrentHtml = useStore((s) => s.setCurrentHtml);

  const [editor, setEditor] = useState<Editor | null>(null);
  const [drawer, setDrawer] = useState<DrawerKey>(null);

  const lastSyncedHtml = useRef(current.html);
  useEffect(() => {
    if (!editor) return;
    if (current.html === lastSyncedHtml.current) return;
    if (current.html === editor.getHTML()) {
      lastSyncedHtml.current = current.html;
      return;
    }
    lastSyncedHtml.current = current.html;
    editor.commands.setContent(current.html || "", false);
  }, [current.html, editor]);

  return (
    <div className="flex h-dvh flex-col bg-bg">
      <TopBar
        editor={editor}
        title={current.title}
        onOpenDrawer={setDrawer}
      />
      <main className="grid min-h-0 w-full flex-1 grid-cols-1 gap-4 px-3 py-3 xl:grid-cols-[260px_minmax(0,1fr)_300px] xl:px-5">
        <aside className="hidden min-h-0 grid-rows-2 gap-3 xl:grid">
          <DraftsSidebar className="min-h-0" />
          <TemplatesPanel className="min-h-0" />
        </aside>

        <section className="flex min-w-0 min-h-0 flex-col gap-3">
          <input
            type="text"
            value={current.title}
            onChange={(e) => setCurrentTitle(e.target.value)}
            placeholder="Untitled draft"
            className="shrink-0 rounded-sm border border-border bg-surface px-4 py-3 text-xl font-semibold text-text outline-none focus:border-accent"
          />
          <div className="shrink-0">
            <Toolbar editor={editor} />
          </div>
          <EditorView
            initialHtml={current.html}
            onChange={setCurrentHtml}
            onEditor={setEditor}
          />
        </section>

        <aside className="hidden min-h-0 flex-col gap-3 xl:flex">
          <PasteHint />
          <ImageLibrary editor={editor} className="min-h-0 flex-1" />
        </aside>
      </main>

      <footer className="shrink-0 border-t border-border px-4 py-2 text-center text-[10px] text-text-faint">
        provided to you by{" "}
        <a href="https://app.warera.io/user/6a146313f0de273b8b1c27f6" target="_blank" rel="noopener noreferrer" className="hover:text-accent">
          Lundgrens Technology AB
        </a>
        {" · "}
        <a href="https://github.com/lundgrenwarera/warera-writer" target="_blank" rel="noopener noreferrer" className="hover:text-accent">
          source
        </a>
      </footer>

      <MobileDrawer open={drawer === "drafts"} title="Drafts" onClose={() => setDrawer(null)}>
        <DraftsSidebar className="h-full" />
      </MobileDrawer>
      <MobileDrawer open={drawer === "templates"} title="Templates" onClose={() => setDrawer(null)}>
        <TemplatesPanel className="h-full" />
      </MobileDrawer>
      <MobileDrawer open={drawer === "images"} title="Image library" onClose={() => setDrawer(null)}>
        <ImageLibrary editor={editor} className="h-full" onInsert={() => setDrawer(null)} />
      </MobileDrawer>
    </div>
  );
}

function TopBar({
  editor,
  title,
  onOpenDrawer,
}: {
  editor: Editor | null;
  title: string;
  onOpenDrawer: (k: DrawerKey) => void;
}) {
  return (
    <header className="shrink-0 border-b border-border bg-bg/95 backdrop-blur">
      <div className="flex items-center justify-between gap-2 px-3 py-2.5 xl:px-5">
        <div className="min-w-0">
          <div className="label text-accent">War Era</div>
          <div className="bracket-heading text-sm text-text">Writer</div>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 xl:hidden">
            <button type="button" className="tb-btn" onClick={() => onOpenDrawer("drafts")} title="Drafts">
              <FileText size={14} />
            </button>
            <button type="button" className="tb-btn" onClick={() => onOpenDrawer("templates")} title="Templates">
              <Layout size={14} />
            </button>
            <button type="button" className="tb-btn" onClick={() => onOpenDrawer("images")} title="Image library">
              <ImageIcon size={14} />
            </button>
          </div>
          <CopyHtmlButton editor={editor} title={title} />
          <a
            href="https://app.warera.io/article/new"
            target="_blank"
            rel="noopener noreferrer"
            className="tb-btn"
            title="Open War Era's article editor in a new tab"
          >
            <span className="hidden sm:inline">↗ War Era editor</span>
            <span className="sm:hidden">↗</span>
          </a>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}

function CopyHtmlButton({ editor, title }: { editor: Editor | null; title: string }) {
  const [state, setState] = useState<"idle" | "done">("idle");
  async function copy() {
    if (!editor) return;
    const html = editor.getHTML();
    try {
      await navigator.clipboard.writeText(html);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = html;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setState("done");
    setTimeout(() => setState("idle"), 1400);
  }
  return (
    <button
      type="button"
      className="tb-btn is-active"
      onClick={copy}
      disabled={!editor}
      title={title ? `Copy HTML for "${title}"` : "Copy HTML"}
    >
      {state === "done" ? "✓ Copied" : "⎘ Copy HTML"}
    </button>
  );
}

function PasteHint() {
  return (
    <section className="tactical-panel shrink-0 rounded-sm p-3 text-[11px] leading-relaxed text-text-muted">
      <h3 className="bracket-heading mb-1.5 text-xs text-text">How to publish</h3>
      <ol className="ml-4 list-decimal space-y-1">
        <li>Click <span className="font-mono text-accent">⎘ Copy HTML</span> above.</li>
        <li>
          Open <a className="text-accent hover:underline" href="https://app.warera.io/article/new" target="_blank" rel="noopener noreferrer">War Era's new-article editor</a>.
        </li>
        <li>Paste into the body. War Era's editor preserves the formatting.</li>
      </ol>
    </section>
  );
}
