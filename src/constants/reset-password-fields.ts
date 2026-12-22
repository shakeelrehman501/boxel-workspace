
import { Lock, ShieldCheck } from "lucide-react";

export const resetPasswordFields = [
  {
    name: "password",
    label: "New password",
    type: "password",
    placeholder: "Enter new password",
    icon: Lock,
  },
  {
    name: "confirmPassword",
    label: "Confirm password",
    type: "password",
    placeholder: "Confirm new password",
    icon: ShieldCheck,
  },
] as const;

export type FieldName =
  (typeof resetPasswordFields)[number]["name"];

export type FormValues = Record<FieldName, string>;

export const initialValues: FormValues = {
  password: "",
  confirmPassword: "",
};