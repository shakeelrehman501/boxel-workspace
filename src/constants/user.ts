export const DEPARTMENTS = [
  "Graphic Designing",
  "3D Modeling",
  "Game Development",
] as const;

export const STATUS = ["Employee", "Intern", "Student"] as const;

export const ROLES = ["super_admin", "admin", "user"] as const;

export type Department = (typeof DEPARTMENTS)[number];
export type Status = (typeof STATUS)[number];
export type Role = (typeof ROLES)[number];
