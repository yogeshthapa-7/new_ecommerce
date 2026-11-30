import z from "zod";

export const LoginFields = z.object({
  username: z.string().min(1, "Username is required"),
  password: z.string().min(1, "Password is required"),
});

export const LoginDto = LoginFields;
export type LoginDto = z.infer<typeof LoginDto>;

export const LoginResponseDto = z.object({
  accessToken: z.string(),
  // refreshToken: z.string().optional(),
  tokenExpiryDateTime: z.coerce.date().optional(),
  userGroupName: z.string().nullable(),
  firstName: z.string().nullable(),
  lastName: z.string().nullable(),
  // user: z.object({
  //   id: z.string(),
  //   username: z.string(),
  //   email: z.string().optional(),
  //   role: z.string().optional(),
  // }).optional(),
});

//TODO: Change API to return this resoponse
// export const LoginResponseDto = z.object({
//   token: z.string(),
//   refreshToken: z.string().optional(),
//   expiresIn: z.number().optional(),
//   user: z.object({
//     id: z.string(),
//     username: z.string(),
//     email: z.string().optional(),
//     role: z.string().optional(),
//   }).optional(),
// });

export type LoginResponseDto = z.infer<typeof LoginResponseDto>;
