'use server';
import { LoginSchema } from "../utils/validationSchemas";
import { RegisterSchema } from "../utils/validationSchemas";
import z from "zod";
import * as bcrypt from "bcryptjs";
import { prisma } from "@/utils/prisma";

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