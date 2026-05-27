import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Template } from "../lib/templates";

export type Current = {
  title: string;
  html: string;
  updatedAt: number;
};

export type Draft = {
  id: string;
  title: string;
  html: string;
  savedAt: number;
};

export type LibraryImage = {
  id: string;
  url: string;
  addedAt: number;
};

type State = {
  current: Current;
  drafts: Draft[];
  images: LibraryImage[];
  templates: Template[];

  setCurrentTitle: (title: string) => void;
  setCurrentHtml: (html: string) => void;
  clearCurrent: () => void;

  saveCurrentAsDraft: (name: string) => string;
  loadDraft: (id: string) => void;
  renameDraft: (id: string, title: string) => void;
  deleteDraft: (id: string) => void;

  addImage: (url: string) => boolean;
  removeImage: (id: string) => void;

  saveTemplate: (name: string, html: string) => string;
  renameTemplate: (id: string, name: string) => void;
  deleteTemplate: (id: string) => void;
};

function uid(): string {
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
}

const emptyCurrent = (): Current => ({ title: "", html: "", updatedAt: Date.now() });

export const useStore = create<State>()(
  persist(
    (set, _get) => ({
      current: emptyCurrent(),
      drafts: [],
      images: [],
      templates: [],

      setCurrentTitle: (title) =>
        set((s) => ({ current: { ...s.current, title, updatedAt: Date.now() } })),

      setCurrentHtml: (html) =>
        set((s) => ({ current: { ...s.current, html, updatedAt: Date.now() } })),

      clearCurrent: () => set({ current: emptyCurrent() }),

      saveCurrentAsDraft: (name) => {
        const id = uid();
        set((s) => ({
          drafts: [
            {
              id,
              title: name.trim() || s.current.title.trim() || "Untitled draft",
              html: s.current.html,
              savedAt: Date.now(),
            },
            ...s.drafts,
          ],
        }));
        return id;
      },

      loadDraft: (id) =>
        set((s) => {
          const d = s.drafts.find((x) => x.id === id);
          if (!d) return {};
          return { current: { title: d.title, html: d.html, updatedAt: Date.now() } };
        }),

      renameDraft: (id, title) =>
        set((s) => ({
          drafts: s.drafts.map((d) => (d.id === id ? { ...d, title: title.trim() || d.title } : d)),
        })),

      deleteDraft: (id) =>
        set((s) => ({ drafts: s.drafts.filter((d) => d.id !== id) })),

      addImage: (url) => {
        const trimmed = url.trim();
        if (!trimmed) return false;
        let added = false;
        set((s) => {
          if (s.images.some((i) => i.url === trimmed)) return {};
          added = true;
          return { images: [{ id: uid(), url: trimmed, addedAt: Date.now() }, ...s.images] };
        });
        return added;
      },

      removeImage: (id) =>
        set((s) => ({ images: s.images.filter((i) => i.id !== id) })),

      saveTemplate: (name, html) => {
        const id = uid();
        set((s) => ({
          templates: [
            { id, name: name.trim() || "Untitled template", html, createdAt: Date.now() },
            ...s.templates,
          ],
        }));
        return id;
      },

      renameTemplate: (id, name) =>
        set((s) => ({
          templates: s.templates.map((t) => (t.id === id ? { ...t, name: name.trim() || t.name } : t)),
        })),

      deleteTemplate: (id) =>
        set((s) => ({ templates: s.templates.filter((t) => t.id !== id) })),
    }),
    {
      name: "warera-writer.store",
      version: 2,
      migrate: () => ({
        current: emptyCurrent(),
        drafts: [],
        images: [],
        templates: [],
      }) as Partial<State>,
    },
  ),
);
