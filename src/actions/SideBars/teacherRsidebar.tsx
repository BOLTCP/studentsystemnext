'use server';
import prisma from '../../lib/db';
import { periodsOfSchedules } from '@/src/types/time';

export type TeacherRightSidebarResponse = {
  status: 200 | 404 | 500;
  message?: string;
  data?: {
    todaysSchedule?: any[];
  };
};

export async function getTeacherTodaySchedule(teacherId: number): Promise<TeacherRightSidebarResponse> {
  try {
    const today = new Date();
    const currentDay = today.toLocaleDateString('en-US', { weekday: 'long' });
    
    const dayMapping: Record<string, string> = {
      'Monday': 'Monday',
      'Tuesday': 'Tuesday',
      'Wednesday': 'Wednesday',
      'Thursday': 'Thursday',
      'Friday': 'Friday',
      'Saturday': 'Saturday',
      'Sunday': 'Sunday',
    };

    const dbDay = dayMapping[currentDay];

    const allSchedules = await prisma.teachersschedule.findMany({
      where: {
        teacher_id: teacherId,
        days: dbDay as any,
      },
      orderBy: {
        time: 'asc',
      }
    });

    if (allSchedules.length === 0) {
      return { status: 404, message: 'Өнөөдөр хичээл байхгүй байна', data: { todaysSchedule: [] } };
    } else {
      return {
        status: 200,
        message: 'Амжилттай',
        data: {
          todaysSchedule: allSchedules,
        }
      }
    }
  } catch (e) {
    console.error("Error fetching teacher today schedule:", e);
    return { status: 500, message: 'Серверийн алдаа гарлаа' };
  }
}
