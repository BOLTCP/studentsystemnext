'use server';
import prisma from '../../lib/db';
import { revalidatePath } from "next/cache";

export type TeacherMajorsResponse = {
  status: 200 | 404 | 500;
  message?: string;
  data?: {
    departmentsMajors?: any;
    teachersMajors?: any;
  };
};

export async function getTeacherMajors(teacherId: number, departmentId: number, edDepartmentId: number): Promise<TeacherMajorsResponse> {
  try {
    const departmentsMajors = await prisma.major.findMany({
      where: { department_id: departmentId }
    });

    const teachersMajors = await prisma.teachersmajorplanning.findMany({
      where: { teacher_id: teacherId }
    });

    // Convert Decimal objects to plain numbers for serialization
    const serializedDepartmentsMajors = departmentsMajors.map(major => ({
      ...major,
      credit_unit_rate: major.credit_unit_rate ? Number(major.credit_unit_rate) : 0,
      major_tuition: major.major_tuition ? Number(major.major_tuition) : 0,
      total_credits_per_year: major.total_credits_per_year ? Number(major.total_credits_per_year) : 0,
    }));

    const serializedTeachersMajors = teachersMajors.map(major => ({
      ...major,
      credit: major.credit ? Number(major.credit) : 0,
    }));

    return {
      status: 200,
      message: 'Амжилттай',
      data: {
        departmentsMajors: serializedDepartmentsMajors,
        teachersMajors: serializedTeachersMajors,
      }
    };
  } catch (e) {
    console.error("Error fetching teacher majors:", e);
    return { status: 500, message: 'Серверийн алдаа гарлаа' };
  }
}

export async function addMajorToTeacher(data: {
  teacherId: number;
  majorId: number;
  departmentId: number;
  departmentOfEducationId: number;
  majorName: string;
  majorYears: number;
  majorCredits: number;
}): Promise<TeacherMajorsResponse> {
  try {
    const newMajorPlanning = await prisma.teachersmajorplanning.create({
      data: {
        teacher_id: data.teacherId,
        major_id: data.majorId,
        department_id: data.departmentId,
        department_of_educations_id: data.departmentOfEducationId,
        academic_degree_of_major: '',
        major_name: data.majorName,
        credit: data.majorCredits * data.majorYears,
        created_at: new Date(),
      }
    });

    return { status: 200, message: 'Мэргэжил амжилттай нэмлээ' };
  } catch (e) {
    console.error("Error adding major to teacher:", e);
    return { status: 500, message: 'Серверийн алдаа гарлаа' };
  }
}

export async function removeMajorFromTeacher(teacherMajorId: number): Promise<TeacherMajorsResponse> {
  try {
    await prisma.teachersmajorplanning.delete({
      where: { teacher_major_id: teacherMajorId }
    });

    return { status: 200, message: 'Мэргэжил амжилттай устгалаа' };
  } catch (e) {
    console.error("Error removing major from teacher:", e);
    return { status: 500, message: 'Серверийн алдаа гарлаа' };
  }
}
