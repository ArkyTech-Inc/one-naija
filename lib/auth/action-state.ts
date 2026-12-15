export type AuthFormField =
  | "fullName"
  | "email"
  | "password"
  | "stateId"
  | "areaId";

export type AuthActionState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Partial<Record<AuthFormField, string>>;
};

export const initialAuthActionState: AuthActionState = {
  status: "idle",
};
