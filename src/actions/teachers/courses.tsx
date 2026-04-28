'use server';
import prisma from '../../lib/db';
import { revalidatePath } from "next/cache";

export type TeacherCoursesResponse = {
  status: 200 | 404 | 500;
  message?: string;
  data?: {
    majors?: any;
    teachersCourses?: any;
    majorsCourses?: any;
    firstYearCourses?: any;
    secondYearCourses?: any;
    thirdYearCourses?: any;
    fourthYearCourses?: any;
    totalCredits?: number;
  };
};

export async function getMajorsCourses(teacherId: number): Promise<TeacherCoursesResponse> {
  try {
    const teachersMajorPlanning = await prisma.teachersmajorplanning.findMany({
      where: { teacher_id: teacherId }
    });

    if (!teachersMajorPlanning || teachersMajorPlanning.length === 0) {
      return { status: 404, message: 'Багшийн мэргэжлийн төлөвлөгөө олдсонгүй' };
    }

    const majorIds = teachersMajorPlanning.map(m => m.major_id);
    const majors = await prisma.major.findMany({
      where: { major_id: { in: majorIds } }
    });

    const teachersCourses = await prisma.teacherscourseplanning.findMany({
      where: { teacher_id: teacherId }
    });

    // Convert Decimal objects to plain numbers for serialization
    const serializedMajors = majors.map(major => ({
      ...major,
      credit_unit_rate: major.credit_unit_rate ? Number(major.credit_unit_rate) : 0,
      major_tuition: major.major_tuition ? Number(major.major_tuition) : 0,
      total_credits_per_year: major.total_credits_per_year ? Number(major.total_credits_per_year) : 0,
    }));

    const serializedTeachersCourses = teachersCourses.map(course => ({
      ...course,
      credit: course.credit ? Number(course.credit) : 0,
    }));

    return {
      status: 200,
      message: 'Амжилттай',
      data: {
        majors: serializedMajors,
        teachersCourses: serializedTeachersCourses,
        majorsCourses: [],
        firstYearCourses: [],
        secondYearCourses: [],
        thirdYearCourses: [],
        fourthYearCourses: [],
      }
    };
  } catch (e) {
    console.error("Error fetching majors courses:", e);
    return { status: 500, message: 'Серверийн алдаа гарлаа' };
  }
}

export async function addCourseToTeacher(data: {
  teacherId: number;
  courseId: number;
  majorId: number;
}): Promise<TeacherCoursesResponse> {
  try {
    const course = await prisma.courses.findUnique({
      where: { course_id: data.courseId }
    });

    if (!course) {
      return { status: 404, message: 'Хичээл олдсонгүй' };
    }

    const newCoursePlanning = await prisma.teacherscourseplanning.create({
      data: {
        teacher_id: data.teacherId,
        major_id: data.majorId,
        course_id: data.courseId,
        major_name: '',
        course_name: course.course_name,
        credit: course.total_credits,
        department_id: course.major_id,
        department_of_edu_id: 0,
        course_code: course.course_code,
        teacher_major_id: 0,
        course_length: 0,
        created_at: new Date(),
      }
    });

    return { status: 200, message: 'Хичээл амжилттай нэмлээ' };
  } catch (e) {
    console.error("Error adding course to teacher:", e);
    return { status: 500, message: 'Серверийн алдаа гарлаа' };
  }
}

export async function removeCourseFromTeacher(teacherCoursePlanningId: number): Promise<TeacherCoursesResponse> {
  try {
    await prisma.teacherscourseplanning.delete({
      where: { teacher_course_planning_id: teacherCoursePlanningId }
    });

    return { status: 200, message: 'Хичээл амжилттай устгалаа' };
  } catch (e) {
    console.error("Error removing course from teacher:", e);
    return { status: 500, message: 'Серверийн алдаа гарлаа' };
  }
}

export async function getTeachersSelectedCourses(teacherId: number): Promise<TeacherCoursesResponse> {
  try {
    const teachersCourses = await prisma.teacherscourseplanning.findMany({
      where: { teacher_id: teacherId }
    });

    // Convert Decimal objects to plain numbers for serialization
    const serializedTeachersCourses = teachersCourses.map(course => ({
      ...course,
      credit: course.credit ? Number(course.credit) : 0,
    }));

    const totalCredits = serializedTeachersCourses.reduce((sum, course) => sum + (course.credit || 0), 0);

    return {
      status: 200,
      message: 'Амжилттай',
      data: {
        teachersCourses: serializedTeachersCourses,
        totalCredits,
      }
    };
  } catch (e) {
    console.error("Error fetching teachers selected courses:", e);
    return { status: 500, message: 'Серверийн алдаа гарлаа' };
  }
}
