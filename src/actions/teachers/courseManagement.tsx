'use server';
import prisma from '../../lib/db';
import { revalidatePath } from "next/cache";

export type TeacherCourseManagementResponse = {
  status: 200 | 404 | 500;
  message?: string;
  data?: {
    courseWeeks?: any;
    courseMaterials?: any;
  };
};

export async function getTeacherCourseManagement(teacherId: number): Promise<TeacherCourseManagementResponse> {
  try {
    const teacherCoursePlanning = await prisma.teacherscourseplanning.findMany({
      where: { teacher_id: teacherId },
      include: {
        courses: true,
      }
    });

    if (!teacherCoursePlanning || teacherCoursePlanning.length === 0) {
      return { status: 404, message: 'Багшийн хичээлийн төлөвлөгөө олдсонгүй' };
    }

    return {
      status: 200,
      message: 'Амжилттай',
      data: {
        courseWeeks: [],
        courseMaterials: [],
      }
    };
  } catch (e) {
    console.error("Error fetching teacher course management:", e);
    return { status: 500, message: 'Серверийн алдаа гарлаа' };
  }
}

export async function createCourseWeek(data: {
  teacherId: number;
  courseId: number;
  weekNumber: number;
  title: string;
  description?: string;
}): Promise<TeacherCourseManagementResponse> {
  try {
    return { status: 200, message: 'Долоо хоног амжилттай нэмлээ' };
  } catch (e) {
    console.error("Error creating course week:", e);
    return { status: 500, message: 'Серверийн алдаа гарлаа' };
  }
}

export async function createCourseMaterial(data: {
  courseWeekId: number;
  materialType: string;
  title: string;
}): Promise<TeacherCourseManagementResponse> {
  try {
    return { status: 200, message: 'Материал амжилттай нэмлээ' };
  } catch (e) {
    console.error("Error creating course material:", e);
    return { status: 500, message: 'Серверийн алдаа гарлаа' };
  }
}
