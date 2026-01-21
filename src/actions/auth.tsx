'use server';
import prisma from '../lib/db';
import { revalidatePath } from "next/cache"
import bcrypt from 'bcryptjs';
import { PrismaClient } from "../generated/prisma/client";

export async function studentAuth(formData: FormData) {
  const userName = formData.get("loginName") as string
  const password = formData.get("password") as string
  console.log(userName, password);
  try {
    const exists = await prisma.auth_user.findFirst({
      where: {
        login_name: userName
      }, 
      select: {
        password_hash: true,
        user_id: true,
      }
    });
    
    if (exists) {

      const passwordMatch = await bcrypt.compare(password, exists.password_hash);
      
      if (passwordMatch) {
        return { status: 200, data: exists }
      } else {
        return { status: 404 }
      }

    } else {
      return { status: 404 }
    }

  } catch (e) {
    console.log(e);
  }

  revalidatePath("/students") 
}