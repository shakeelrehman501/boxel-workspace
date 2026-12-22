import {
  type Department,
  type Status,
  type Role,
  DEPARTMENTS,
  STATUS,
  ROLES,
} from "@/constants/user";
import { Model, Schema, model, models } from "mongoose";

export interface IUser {
  username: string;
  phoneNo: string;
  email: string;
  department: Department;
  status: Status;
  password: string;
  confirmPassword: string;
  verifyCode: string;
  verifyCodeExpiry: Date;
  isVerified: boolean;
  role: Role;
  otp?: string;
  otpExpiry?: Date;
  resetToken?: string;
  resetTokenExpiry?: Date;
}

const userSchema = new Schema<IUser>(
  {
    username: { type: String, required: true },
    phoneNo: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    department: { type: String, enum: DEPARTMENTS, required: true },
    status: { type: String, enum: STATUS, required: true },
    password: { type: String, required: true, select: false },
    confirmPassword: { type: String },
    isVerified: { type: Boolean, default: false },
    role: { type: String, enum: ROLES, default: "user" },
    otp: { type: String, default: null, select: false },
    otpExpiry: { type: Date, default: null },
    resetToken: { type: String, select: false },
    resetTokenExpiry: { type: Date, select: false },
  },
  { timestamps: true },
);

const User = (models?.User as Model<IUser>) || model<IUser>("User", userSchema);

export default User;
