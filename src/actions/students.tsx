'use server';
import prisma from '../lib/db';
import { revalidatePath } from "next/cache"
import bcrypt from 'bcryptjs';
import { PrismaClient } from "../generated/prisma/client";
import { Decimal } from '@prisma/client/runtime/index-browser';

export type LoginResponse = {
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

export async function getUserData(id: string): Promise<LoginResponse> {
  const userId = parseInt(id);

  if (isNaN(userId)) {
    return { status: 404, message: 'Invalid User ID format' };
  }

  try {

    const [userData, student, userPreferences] = await Promise.all([
      prisma.auth_user.findFirst({ where: { user_id: userId } }),
      prisma.student.findUnique({ where: { user_id: userId } }),
      prisma.userpreferences.findFirst({ where: { user_id: userId } }),
    ]);

    const [department, major] = await Promise.all([
      prisma.department.findUnique({ where: { department_id: student?.department_id as number } }),
      prisma.major.findUnique({ where: { major_id: student?.major_id as number} }),
    ]);

    const departmentsofeducation = await prisma.departmentsofeducation.findUnique({
      where: { departments_of_education_id: department?.department_of_edu_id as number },
    });


    const [studentcurriculum, schedules] = await Promise.all([
      prisma.studentcurriculum.findFirst({ where: { student_id: student?.student_id }, }),
      prisma.studentsschedule.findMany({ where: { student_id: student?.student_id }, orderBy: { schedule_type: 'desc' }}),
    ]);

    const studYear = yearFunc(student?.year_classification);
    const studSemester = semesterFunc[`${student?.semester_specification}`];
    const yearSemester: any[] = JSON.parse(JSON.stringify(studentcurriculum?.students_curriculum))[studYear][studSemester];
    let courses: any[] = [];

    for (let i = 0; i < yearSemester.length; i++) {
      const course = await prisma.courses.findUnique({
        where: {
          course_id: yearSemester[i],
        }
      });
      courses.push(course);
    }

    const { password_hash, ...safeUserData } = userData as any;

    return {
      status: 200,
      data: {
        user: safeUserData,
        student: student,
        preferences: userPreferences,
        department: department,
        edDepartment: departmentsofeducation,
        major: JSON.stringify(major),
        studCourses: courses,
        studSchedules: schedules,
      }
    };

   
  } catch (e) {
    console.log("Login Server Actions Error:", e);
    return { status: 500, message: 'Internval server error' };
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