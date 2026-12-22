import type { LucideIcon } from "lucide-react";

export type BaseFieldTypes = {
  name: string;
  label: string;
  placeholder: string;
  icon: LucideIcon;
  fullWidth?: boolean;
};

export type InputFieldTypes = BaseFieldTypes & {
  type: "text" | "tel" | "email" | "password";
  options?: never;
};

export type SelectField = BaseFieldTypes & {
  type: "select";
  options: readonly string[];
};

export type SignupFormConfig = InputFieldTypes | SelectField;
