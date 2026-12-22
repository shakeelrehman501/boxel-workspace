import { Mail } from "lucide-react";
import { InputFieldTypes } from "./fields-type";

export const forgotPasswordFields = [
  {
    name: "email",
    label: "Email address",
    type: "email",
    placeholder: "you@gmail.com",
    icon: Mail,
  },
] as const satisfies readonly InputFieldTypes[];

export type FieldName = "email";

export type FormValues = { email: string };

export const initialValues: FormValues = {email: ""};
