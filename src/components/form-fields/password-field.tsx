// components/form/password-field.tsx
"use client";

import { useState, type ComponentProps } from "react";
import { Eye, EyeOff, type LucideIcon } from "lucide-react";
import { FieldWrapper, inputStyle } from "./field-wrapper";

type Props = Omit<ComponentProps<"input">, "id" | "name" | "type"> & {
  name: string;
  label: string;
  icon: LucideIcon;
  error?: string;
  wrapperClassName?: string;
};

export function PasswordField({
  name,
  label,
  icon,
  wrapperClassName,
  error,
  ...props
}: Props) {
  const [visible, setVisible] = useState(false);

  return (

    <FieldWrapper
      id={name}
      label={label}
      icon={icon}
      className={wrapperClassName}
      error={error}
    >
      <input
        id={name}
        name={name}
        type={visible ? "text" : "password"}
        className={inputStyle}
        {...props}
      />
      <button
        type="button"
        onClick={() => setVisible((v) => !v)}
        className="shrink-0 rounded text-slate-400 hover:text-slate-200 focus-visible:outline-2 focus-visible:outline-indigo-300"
      >
        {visible ? (
          <EyeOff className="h-4 w-4" aria-hidden="true" />
        ) : (
          <Eye className="h-4 w-4" aria-hidden="true" />
        )}
      </button>
      
    </FieldWrapper>
  );
}
