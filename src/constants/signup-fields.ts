import {
  User,
  Phone,
  Mail,
  Building2,
  BadgeCheck,
  Lock,
  ShieldCheck,
} from "lucide-react";

import { DEPARTMENTS, STATUS } from "./user";
import type {  SignupFormConfig } from "./fields-type";


export const signupFields = [
  {
    name: "username",
    label: "Full name",
    type: "text",
    placeholder: "e.g. Ali Ahmed",
    icon: User,
  },
  {
    name: "phoneNo",
    label: "Phone number",
    type: "tel",
    placeholder: "e.g. 0300 1234567",
    icon: Phone,
  },
  {
    name: "email",
    label: "Email address",
    type: "email",
    placeholder: "you@gmail.com",
    icon: Mail,
    fullWidth: true,
  },
  {
    name: "department",
    label: "Department",
    type: "select",
    placeholder: "Select your department",
    icon: Building2,
    options: DEPARTMENTS,
  },
  {
    name: "status",
    label: "Status",
    type: "select",
    placeholder: "Select your status",
    icon: BadgeCheck,
    options: STATUS,
  },
  {
    name: "password",
    label: "Password",
    type: "password",
    placeholder: "Minimum 8 characters",
    icon: Lock,
  },
  {
    name: "confirmPassword",
    label: "Confirm password",
    type: "password",
    placeholder: "Re-enter your password",
    icon: ShieldCheck,
  },
] as const satisfies readonly SignupFormConfig[];

export type FieldName = (typeof signupFields)[number]["name"];

export type FormValues = Record<FieldName, string>;

export const initialValues: FormValues = {
  username: "",
  phoneNo: "",
  email: "",
  department: "",
  status: "",
  password: "",
  confirmPassword: "",
};
