import { Mail, Lock } from "lucide-react";
import { InputFieldTypes } from "./fields-type";

export const loginFields = [
  {
    name: "email",
    label: "Email address",
    type: "email",
    placeholder: "you@gmail.com",
    icon: Mail,
  },
  {
    name: "password",
    label: "Password",
    type: "password",
    placeholder: "Minimum 8 characters",
    icon: Lock,
  },
] as const satisfies readonly InputFieldTypes[];

export type FieldName = (typeof loginFields)[number]["name"];

export type FormValues = Record<FieldName, string>;

export const initialValues: FormValues = {
  email: "",
  password: "",
};
