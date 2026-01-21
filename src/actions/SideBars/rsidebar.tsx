'use server';
import prisma from '../../lib/db';
import { revalidatePath } from "next/cache"
import bcrypt from 'bcryptjs';
import { PrismaClient } from "../../generated/prisma/client";
import { studentsSchedule } from '../../types/curriculum';
import { days } from '../../types/days';
import { days_type_enum } from '../../generated/prisma/client';

export type RightSideBarDataResponse = {
  status: 200 | 404 | 500;
  message?: string;
  data?: {
    schedules: any;
  };
};

export async function getRightSideBarData(student_id?: number): Promise<RightSideBarDataResponse> {
  const currentDay = days[(new Date().getDay())]; 
  
  const stud_id = student_id;
  try {
    const studSchedules = await prisma.studentsschedule.findMany({
      where: {
        AND: {
          student_id: stud_id,
          days: 'Tuesday' as days_type_enum,
        }
      },
      orderBy: {
        schedules_timetable_position: 'asc'
      }
    });
    console.log(studSchedules)
    
    if (studSchedules.length === 0) {
      return { status: 404, message: 'Оюутанд одоогоор хуваарь байхгүй байна', data: { schedules: [] } };
    } else {
      return { status: 200, message: 'Оюутны хуваариуд', data: { schedules: studSchedules } };
    }

  } catch (e) {
    console.log(e);
  }

  return { status: 500, message: 'Серверийн алдаа гарлаа' }; 
}