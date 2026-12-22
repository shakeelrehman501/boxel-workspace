// components/auth/form-field.tsx

import { SignupFormConfig } from "@/constants/fields-type";
import { PasswordField } from "../form-fields/password-field";
import { SelectField } from "../form-fields/select-field";
import { TextField } from "../form-fields/text-field";

type Props = SignupFormConfig & {
  value: string;
  onChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => void;
  error?: string;
};

export function SignupForm({ type, options, fullWidth, error, ...field }: Props) {
  const wrapperClassName = fullWidth ? "min-[480px]:col-span-2" : "";
  

  switch (type) {
    case "password":
      return <PasswordField {...field} wrapperClassName={wrapperClassName} error={error}  />;
    case "select":
      return (
        <SelectField
          {...field}
          options={options ?? []}
          wrapperClassName={wrapperClassName}
          
          error={error}
        />
      );
    default:
      return (
        <TextField {...field} type={type} wrapperClassName={wrapperClassName} error={error} />
      );
  }
}
