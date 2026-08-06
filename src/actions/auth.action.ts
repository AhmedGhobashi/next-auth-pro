'use server';
import { LoginSchema } from "../utils/validationSchemas";
import { RegisterSchema } from "../utils/validationSchemas";
import z from "zod";
import * as bcrypt from "bcryptjs";
import { prisma } from "@/utils/prisma";
import { signIn, signOut} from "@/auth";
import { AuthError } from "next-auth";

interface LoginTypeDto {
     data: z.infer <typeof LoginSchema>;
    }
interface RegisterTypeDto {
     data: z.infer <typeof RegisterSchema>;
    }
// login
export const loginAction = async (data:LoginTypeDto)=>{
    const validation = LoginSchema.safeParse(data);
    if (!validation.success){
        return {error: validation.error.issues[0].message}
    }
    const {email, password}= validation.data;
    try{
        await signIn ("credentials", {email, password, redirectTo: "/profile"})  
        return {success: true, message: "logged in successfully"}

    }catch(error){
        if(error instanceof AuthError){
            switch(error.type){
                case "CredentialsSignin":
                    return {success:false, message: "invalid email or password"}
                default:
                    return {success: false, message: "something went wrong"}
            }
        }
        throw error;
    }
    
    
}

// register
export const registerAction = async (data:RegisterTypeDto)=>{
    const validation = RegisterSchema.safeParse(data);
    if (!validation.success){
        return {success: false, message: validation.error.issues[0].message}
    }
    const {name ,email,password}= validation.data;
    const user = await prisma.user.findUnique({where: {email}})
    if(user) return {success: false, message: "user already exists"}

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash (password, salt)

    await prisma.user.create({data:{name,email,password: hashedPassword}})
    return {success: true, message:"registered successfully"}
}

// sign out
export const logoutAction= async ()=>{
    await signOut();
}