'use server';
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import s3Client from "../lib/s3Client";
import { revalidatePath } from "next/cache"
import prisma from "../lib/db";

export type fileUploadResponse = {
  status: 200 | 404 | 500;
  message?: string;
  data?: {
    user: any;
    student: any;
    preferences?: any;
    department: any;
    edDepartment: any;
    major: any;
    studCourses?: any;
    studSchedules?: any;
  };
};

export async function HandleProfileUpload(formData: FormData) {

  const file = formData.get('file') as File;
  const studId = formData.get('studId') as string;
  if (!file) return;
  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);
  const fileName = `profile-${Date.now()}-${file.name}`;

  try {
    await UploadFile(buffer, fileName);
    const result = await prisma.student.update({
      where: {
        student_id: parseInt(studId)
      }, 
      data: {
        photo: fileName
      }
    });
    return { status: 200, message: 'Профайл зураг амжилттай солигдлоо.' };
  } catch (e) {
    console.error("Pipeline Error:", e);
    return { status: 500 }
  }
}

export async function HandleTeacherProfileUpload(formData: FormData) {

  const file = formData.get('file') as File;
  const userId = formData.get('userId') as string;
  if (!file) return;
  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);
  const fileName = `profile-${Date.now()}-${file.name}`;

  try {
    await UploadFile(buffer, fileName);
    const result = await prisma.auth_user.update({
      where: {
        user_id: parseInt(userId)
      }, 
      data: {
        profile_picture: fileName
      }
    });
    return { status: 200, message: 'Профайл зураг амжилттай солигдлоо.' };
  } catch (e) {
    console.error("Pipeline Error:", e);
    return { status: 500 }
  }
}

export default async function UploadFile(file: Buffer, fileName: string) {

  const command = new PutObjectCommand({
    Bucket: process.env.BUCKET_NAME,
    Key: fileName,
    Body: file,
    ContentType: 'image/jpeg',
  });
  
  return await s3Client.send(command);
}

