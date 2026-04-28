'use server';
import prisma from '../../lib/db';
import { revalidatePath } from "next/cache"
import { days } from '../../types/days';
import { days_type_enum } from '../../generated/client';

export type TeacherRightSideBarDataResponse = {
  status: 200 | 404 | 500;
  message?: string;
  data?: {
    schedules: any;
  };
};

export async function getTeacherRightSideBarData(teacher_id?: number): Promise<TeacherRightSideBarDataResponse> {
  const currentDay = days[(new Date().getDay())]; 
  
  const teach_id = teacher_id;
  try {
    const teacherSchedules = await prisma.teachersschedule.findMany({
      where: {
        AND: {
          teacher_id: teach_id,
          days: 'Tuesday' as days_type_enum,
        }
      },
      orderBy: {
        schedules_timetable_position: 'asc'
      }
    });
    
    if (teacherSchedules.length === 0) {
      return { status: 404, message: 'Багшод одоогоор хуваарь байхгүй байна', data: { schedules: [] } };
    } else {
      return { status: 200, message: 'Багшийн хуваариуд', data: { schedules: teacherSchedules } };
    }

  } catch (e) {
    console.log(e);
  }

  return { status: 500, message: 'Серверийн алдаа гарлаа' }; 
}
