// components/auth/form-field.tsx

import { InputFieldTypes } from "@/constants/fields-type";
import { PasswordField } from "../form-fields/password-field";
import { TextField } from "../form-fields/text-field";

type Props = InputFieldTypes & {
  value: string;
  onChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => void;
  error?: string;
};

export function LoginForm({ type, error, ...field }: Props) {
  switch (type) {
    case "password":
      return <PasswordField {...field} error={error} />;
    default:
      return <TextField {...field} type={type} error={error} />;
  }
}
