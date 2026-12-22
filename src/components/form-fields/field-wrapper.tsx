// components/form/field-wrapper.tsx
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

const wrapperStyle =
  "flex h-12 items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-3 text-slate-400 transition-colors hover:border-white/20 focus-within:border-indigo-400/60 focus-within:bg-indigo-400/5 focus-within:ring-1 focus-within:ring-indigo-400/50";

type Props = {
  id: string;
  label: string;
  icon: LucideIcon;
  className?: string;
  error?:string;
  children: ReactNode;
};

export function FieldWrapper({ id, label, icon: Icon,  className = "", error, children }: Props) {

  return (
    <div className={`min-w-0 ${className}`}>
      <label htmlFor={id} className="mb-1.5 ml-1.5 block text-[13px] font-medium text-slate-300">
        {label}
      </label>
      <div className={wrapperStyle}>
        <Icon aria-hidden="true" className="h-4 w-4 shrink-0" />
        {children}
      </div>
      {error && (
        <p id={`${id}-error`}  className="mt-1.5 text-xs text-red-400">
          {error}
          
        </p>
      )}
    </div>
  );
}

export const inputStyle =
  "h-full w-full min-w-0 flex-1 bg-transparent text-sm text-slate-100 outline-none placeholder:text-slate-500";