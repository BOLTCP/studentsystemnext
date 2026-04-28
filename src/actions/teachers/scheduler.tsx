'use server';
import prisma from '../../lib/db';
import { revalidatePath } from "next/cache";

export type TeacherSchedulerResponse = {
  status: 200 | 404 | 500;
  message?: string;
  data?: {
    teachersSchedule?: any;
    availableClassrooms?: any;
  };
};

export async function getTeacherSchedule(teacherId: number): Promise<TeacherSchedulerResponse> {
  try {
    const teachersSchedule = await prisma.teachersschedule.findMany({
      where: { teacher_id: teacherId },
      orderBy: {
        schedules_timetable_position: 'asc'
      }
    });

    const availableClassrooms = await prisma.classrooms.findMany();

    return {
      status: 200,
      message: 'Амжилттай',
      data: {
        teachersSchedule,
        availableClassrooms,
      }
    };
  } catch (e) {
    console.error("Error fetching teacher schedule:", e);
    return { status: 500, message: 'Серверийн алдаа гарлаа' };
  }
}

export async function createTeacherSchedule(data: {
  teacherId: number;
  courseId: number;
  majorId: number;
  classroomId?: number;
  days: string;
  time: string;
  scheduleType: string;
  schedulesTimetablePosition: number;
}): Promise<TeacherSchedulerResponse> {
  try {
    const newSchedule = await prisma.teachersschedule.create({
      data: {
        teacher_id: data.teacherId,
        course_id: data.courseId,
        major_id: data.majorId,
        classroom_id: data.classroomId,
        days: data.days as any,
        time: data.time as any,
        schedule_type: data.scheduleType as any,
        schedules_timetable_position: data.schedulesTimetablePosition,
        course_planning_id: 0,
        course_name: '',
        teacher_name: '',
        teachers_email: '',
        created_at: new Date(),
      }
    });

    return { status: 200, message: 'Хуваарь амжилттай нэмлээ' };
  } catch (e) {
    console.error("Error creating teacher schedule:", e);
    return { status: 500, message: 'Серверийн алдаа гарлаа' };
  }
}

export async function updateTeacherSchedule(scheduleId: number, data: {
  classroomId?: number;
  days?: string;
  time?: string;
}): Promise<TeacherSchedulerResponse> {
  try {
    await prisma.teachersschedule.update({
      where: { teachers_schedule_id: scheduleId },
      data: {
        ...(data.classroomId && { classroom_id: data.classroomId }),
        ...(data.days && { days: data.days as any }),
        ...(data.time && { time: data.time as any }),
      }
    });

    return { status: 200, message: 'Хуваарь амжилттай шинэчиллээ' };
  } catch (e) {
    console.error("Error updating teacher schedule:", e);
    return { status: 500, message: 'Серверийн алдаа гарлаа' };
  }
}

export async function deleteTeacherSchedule(scheduleId: number): Promise<TeacherSchedulerResponse> {
  try {
    await prisma.teachersschedule.delete({
      where: { teachers_schedule_id: scheduleId }
    });

    return { status: 200, message: 'Хуваарь амжилттай устгалаа' };
  } catch (e) {
    console.error("Error deleting teacher schedule:", e);
    return { status: 500, message: 'Серверийн алдаа гарлаа' };
  }
}
