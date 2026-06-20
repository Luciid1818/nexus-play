// src/types/next-auth.d.ts
import { type DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      role: "ADMIN" | "MODERATOR" | "USER";
    } & DefaultSession["user"];
  }
  interface User {
    id: string;
    role: "ADMIN" | "MODERATOR" | "USER";
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string;
    role: "ADMIN" | "MODERATOR" | "USER";
  }
}
