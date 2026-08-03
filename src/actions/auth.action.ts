'use server';
import { LoginSchema } from "../utils/validationSchemas";
import { RegisterSchema } from "../utils/validationSchemas";
import z from "zod";

interface LoginTypeDto {
     data: z.infer <typeof LoginSchema>;
    }
interface RegisterTypeDto {
     data: z.infer <typeof RegisterSchema>;
    }

export const loginAction = async (data:LoginTypeDto)=>{
    const validation = LoginSchema.safeParse(data);
    if (!validation.success){
        return {error: validation.error.issues[0].message}
    }
    console.log(data);
    return {success: "Logged in successfully!"}
}


export const registerAction = async (data:RegisterTypeDto)=>{
    const validation = LoginSchema.safeParse(data);
    if (!validation.success){
        return {error: validation.error.issues[0].message}
    }
    console.log(data);
    return {success: "Registered successfully!"}
}