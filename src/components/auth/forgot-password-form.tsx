// components/auth/form-field.tsx

import type { InputFieldTypes } from "@/constants/fields-type";
import { TextField } from "../form-fields/text-field";

type Props = InputFieldTypes & {
  value: string;
  onChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => void;
  error?: string;
};

export function ForgotPasswordForm({ type, error, ...field }: Props) {
  return <TextField {...field} type={type} error={error} />;
}
