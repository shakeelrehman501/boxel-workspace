
import type { ComponentProps } from "react";
import type { LucideIcon } from "lucide-react";
import { FieldWrapper, inputStyle } from "./field-wrapper";

type Props = Omit<ComponentProps<"input">, "id" | "name"> & {
  name: string;
  label: string;
  icon: LucideIcon;
  error?: string;
  wrapperClassName?: string;
};

export function TextField({
  name,
  label,
  icon,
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
      <input
        id={name}
        name={name}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${name}-error` : undefined}
        className={inputStyle}
        {...props}
      />
    </FieldWrapper>
  );
}
