"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";

export function FileInput({ id, accept, label, hint, error, onChange, multiple }: { id: string; accept?: string; label: string; hint?: string; error?: string; onChange: (files: File[]) => void; multiple?: boolean }) {
  const [names, setNames] = useState<string[]>([]);
  return (
    <div>
      <label
        htmlFor={id}
        className={cn(
          "flex min-h-[92px] cursor-pointer flex-col items-center justify-center gap-1 rounded-2xl border border-dashed px-4 py-5 text-center transition-colors hover:border-brand/60",
          error ? "border-[#ff6b5b]" : "border-line",
        )}
      >
        <svg aria-hidden viewBox="0 0 24 24" className="size-6 text-brand" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M12 16V4M7 9l5-5 5 5M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3" /></svg>
        <span className="text-[15px] font-medium text-paper">{names.length ? names.join(", ") : label}</span>
        {hint && <span className="text-[13px] text-muted">{hint}</span>}
      </label>
      <input
        id={id}
        type="file"
        accept={accept}
        multiple={multiple}
        className="sr-only"
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        onChange={(e) => {
          const files = Array.from(e.target.files ?? []);
          setNames(files.map((f) => f.name));
          onChange(files);
        }}
      />
      {error && <p id={`${id}-error`} role="alert" className="mt-2 text-[14px] font-medium text-[#ff8a7a]">{error}</p>}
    </div>
  );
}
