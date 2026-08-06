import Credentials from "next-auth/providers/credentials";
import { LoginSchema } from "./utils/validationSchemas";
import { prisma } from "./utils/prisma";
import * as bcrypt from "bcryptjs";
import type { NextAuthConfig } from "next-auth"
 
// Notice this is only an object, not a full Auth.js instance
export default {
  providers: [
    Credentials({
      async authorize (data) {
        const validation = LoginSchema.safeParse(data);
        if (validation.success){
          const {email, password}= validation.data;
          const user = await prisma.user.findUnique({where:{email}});
          if(!user|| !user.password){
            return null
          }
          const isPasswordMatch = await bcrypt.compare(password /* coming from the client */, user.password)
          if(isPasswordMatch){
            return user;
          }
          
        }
        return null;
      }
    }),
  ],
} satisfies NextAuthConfig