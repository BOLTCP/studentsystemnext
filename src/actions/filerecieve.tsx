'use server';
import { S3Client, PutObjectCommand, GetObjectCommand } from "@aws-sdk/client-s3";
import s3Client from "../lib/s3Client";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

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

export async function GetFileBase64(fileName: string) {
  console.log(fileName);
   const command = new GetObjectCommand({
    Bucket: process.env.BUCKET_NAME,
    Key: fileName,
  });

  const response = await s3Client.send(command);
  const str = await response.Body?.transformToString("base64");
  return `data:image/jpeg;base64,${str}`;
}

