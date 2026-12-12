import { cn } from "@/lib/cn";

export function Field({
  id,
  label,
  hint,
  error,
  required,
  children,
  className,
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label htmlFor={id} className="text-[15px] font-medium text-paper">
        {label} {required ? <span className="text-brand" aria-hidden>*</span> : <span className="text-[13px] font-normal text-muted">(optional)</span>}
      </label>
      {children}
      {hint && !error && <p id={`${id}-hint`} className="text-[14px] text-muted">{hint}</p>}
      {error && (
        <p id={`${id}-error`} role="alert" className="text-[14px] font-medium text-[#ff8a7a]">
          {error}
        </p>
      )}
    </div>
  );
}

export function fieldProps(id: string, error?: string, hint?: string) {
  return {
    id,
    name: id,
    "aria-invalid": error ? (true as const) : undefined,
    "aria-describedby": error ? `${id}-error` : hint ? `${id}-hint` : undefined,
    className: "field",
  };
}

export function DemoNotice({ children }: { children: React.ReactNode }) {
  return (
    <div role="note" className="flex gap-3 rounded-2xl border border-dashed border-brand/50 bg-brand/[0.06] p-4 text-[14px] leading-snug text-brand">
      <svg aria-hidden viewBox="0 0 20 20" className="mt-0.5 size-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="10" cy="10" r="7.5" /><path d="M10 6.5v4M10 13.5h.01" /></svg>
      <p>{children}</p>
    </div>
  );
}

export const countries = ["Sri Lanka", "Australia", "Canada", "India", "Maldives", "Qatar", "Saudi Arabia", "Singapore", "United Arab Emirates", "United Kingdom", "United States", "Other"];

export function validateEmail(v: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
}
export function validatePhone(v: string) {
  return /^\+\d[\d\s-]{6,16}$/.test(v.trim());
}

export function makeRef(prefix: string) {
  const d = new Date();
  const ymd = `${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `${prefix}-${ymd}-${rand}`;
}

export function saveSession(key: string, value: unknown) {
  try {
    sessionStorage.setItem(key, JSON.stringify(value));
  } catch {}
}
export function readSession<T>(key: string): T | null {
  try {
    const v = sessionStorage.getItem(key);
    return v ? (JSON.parse(v) as T) : null;
  } catch {
    return null;
  }
}
