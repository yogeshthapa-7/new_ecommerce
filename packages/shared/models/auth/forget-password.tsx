import z from "zod";

export const ForgetPasswordFields = z.object({
  username: z.string().min(1, "Username is required"), // matches C# Username
});

export type ForgetPasswordDto = z.infer<typeof ForgetPasswordFields>;
