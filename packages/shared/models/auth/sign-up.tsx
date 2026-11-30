import * as z from "zod";

const SignUpFields = z.object({
  fullName: z
    .string()
    .min(1, "Full name is required")
    .refine((val) => val.trim().split(" ").length >= 2, {
      message: "Please enter both first and last name",
    }),
  userName: z
    .union([
      z
        .string()
        .min(10, { message: "Number must be at least 10 characters long" })
        .startsWith("98"),
      z.email(),
    ])
    .nonoptional(),
  password: z
    .string()
    .min(6, "Password must be at least 8 characters")
    .regex(/[A-Z]/, {
      message: "Must contain at least one uppercase letter",
    }),
  type: z.literal(["mobile", "email"]).default("mobile").optional(),
});
export const SignUpDto = SignUpFields;
export type SignUpDto = z.infer<typeof SignUpDto>;

export const SignUpObject = () => {
  const obj: SignUpDto = {
    fullName: "",
    userName: "",
    password: "",
  };
  return obj;
};
