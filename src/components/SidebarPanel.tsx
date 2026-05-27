import type { ReactNode } from "react";
import { clsx } from "clsx";

type Props = {
  title: string;
  actionLabel: string;
  actionDisabled?: boolean;
  actionTitle?: string;
  onAction: () => void;
  className?: string;
  children: ReactNode;
};

export function SidebarPanel({ title, actionLabel, actionDisabled, actionTitle, onAction, className, children }: Props) {
  return (
    <section className={clsx("tactical-panel flex flex-col rounded-sm", className)}>
      <header className="flex shrink-0 items-center justify-between px-3 pt-3">
        <h2 className="bracket-heading text-xs text-text">{title}</h2>
        <button
          type="button"
          className="tb-btn is-active"
          disabled={actionDisabled}
          onClick={onAction}
          title={actionTitle}
        >
          {actionLabel}
        </button>
      </header>
      <div className="min-h-0 flex-1 overflow-y-auto px-3 pb-3 pt-2">{children}</div>
    </section>
  );
}
