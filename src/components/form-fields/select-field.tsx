// components/form/select-field.tsx
import type { ComponentProps } from "react";
import { type LucideIcon } from "lucide-react";
import { FieldWrapper, inputStyle } from "./field-wrapper";

type Props = Omit<ComponentProps<"select">, "id" | "name"> & {
  name: string;
  label: string;
  icon: LucideIcon;
  placeholder: string;
  options: readonly string[];
  error?: string;
  wrapperClassName?: string;
};

export function SelectField({
  name,
  label,
  icon,
  placeholder,
  options,
  wrapperClassName,
  error,
  ...props
}: Props) {
  return (
    <FieldWrapper
      id={name}
      label={label}
      icon={icon}
      className={wrapperClassName}
      error={error}
    >
      <select
        id={name}
        name={name}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${name}-error` : undefined}
        className={`${inputStyle} cursor-pointer text-white  has-[option[value='']:checked]:text-slate-400`}
        {...props}
        
      >
        <option value="" disabled className="bg-slate-900 text-slate-400">
          {placeholder}
        </option>
        {options.map((o) => (
          <option key={o} value={o} className="bg-slate-900 py-2 text-white">
            {o}
          </option>
        ))}
      </select>
    </FieldWrapper>
  );
}
