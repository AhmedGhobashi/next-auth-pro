import NextAuth, {type DefaultSession} from "next-auth";
import {User, Role} from '@prisma/client';

declare module "next-auth"{
    interface Session {
        user: DefaultSession["user"]& {role: Role}
    }
}

// import NextAuth, { type DefaultSession } from "next-auth";
// import { Role } from "@prisma/client";

// declare module "next-auth" {
//   interface Session {
//     user: {
//       id: string;
//       role: Role;
//     } & DefaultSession["user"];
//   }
// }

// declare module "next-auth/jwt" {
//   interface JWT {
//     role?: Role;
//   }
// }