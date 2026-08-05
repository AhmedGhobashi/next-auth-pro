import { z } from "zod";

export const LoginSchema = z.object({
  email: z
    .string()
    .min(1, "Email is required")
    .email({ message: "Email is not valid" }), 
  password: z
    .string()
    .min(6, {message:"Password must be at least 6 characters long"}),
});


export const RegisterSchema = z.object({
  name:z
    .string().min(2 ,{message: "name must be at least 2 characters long"}),
  email: z
    .string()
    .min(3, "Email is required")
    .email({ message: "Email is not valid" }), 
  password: z
    .string()
    .min(6, {message:"Password must be at least 6 characters long"}),
});