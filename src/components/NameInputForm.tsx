import { useState } from "react";

type Props = {
  initial?: string;
  placeholder: string;
  onSubmit: (value: string) => void;
  onCancel: () => void;
};

export function NameInputForm({ initial = "", placeholder, onSubmit, onCancel }: Props) {
  const [value, setValue] = useState(initial);
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(value);
      }}
      className="mb-2 flex gap-1"
    >
      <input
        autoFocus
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        className="flex-1 rounded border border-border bg-bg px-2 py-1 font-mono text-[11px] text-text focus:border-accent focus:outline-none"
        onKeyDown={(e) => {
          if (e.key === "Escape") onCancel();
        }}
      />
      <button type="submit" className="tb-btn is-active">OK</button>
      <button type="button" className="tb-btn" onClick={onCancel}>✕</button>
    </form>
  );
}
