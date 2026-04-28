'use server';
import prisma from '../lib/db';
import { revalidatePath } from "next/cache"
import bcrypt from 'bcryptjs';
import { Decimal } from '@prisma/client/runtime/index-browser';

export type LoginResponse = {
  status: 200 | 404 | 500;
  message?: string;
  data?: {
    user: any;
    teacher: any;
    preferences?: any;
    department: any;
    edDepartment: any;
    major: any;
    teachCourses?: any;
    teachersSchedules?: any;
  };
};

export async function getUserData(id: string): Promise<LoginResponse> {
  const userId = parseInt(id);

  if (isNaN(userId)) {
    return { status: 404, message: 'Invalid User ID format' };
  }

  try {
    const [userData, teacher, userPreferences] = await Promise.all([
      prisma.auth_user.findFirst({ where: { user_id: userId } }),
      prisma.teacher.findUnique({ where: { user_id: userId } }),
      prisma.userpreferences.findFirst({ where: { user_id: userId } }),
    ]);

    if (!userData || !teacher) {
      return { status: 404, message: 'User or teacher not found' };
    }

    const [department, edDepartment] = await Promise.all([
      prisma.department.findUnique({ where: { department_id: teacher.department_id as number } }),
      prisma.departmentsofeducation.findUnique({ where: { departments_of_education_id: teacher.departments_of_education_id } }),
    ]);

    const [teachCourses, teachersSchedules] = await Promise.all([
      prisma.teacherscourseplanning.findMany({ where: { teacher_id: teacher.teacher_id } }),
      prisma.teachersschedule.findMany({ where: { teacher_id: teacher.teacher_id } }),
    ]);

    const { password_hash, ...safeUserData } = userData as any;

    return {
      status: 200,
      data: {
        user: safeUserData,
        teacher: teacher,
        preferences: userPreferences,
        department: department,
        edDepartment: edDepartment,
        major: null,
        teachCourses: teachCourses,
        teachersSchedules: teachersSchedules,
      }
    };
   
  } catch (e) {
    console.log("Login Server Actions Error:", e);
    return { status: 500, message: 'Internal server error' };
  }
}

function yearFunc(str?: string) {
  const res = str === 'freshman' ? 'first_year' : str === 'junior' ? 'second_year' 
    : str === 'sophomore' ? 'third_year' : str === 'senior' ? 'fourth_year' : '';
  return res;
}

const semesterFunc: Record<string, any> = { 
  firstSemester: 'first_semester', secondSemester: 'second_semester',
  thirdSemester: 'third_semester', fourthSemester: 'fourth_semester'
 };