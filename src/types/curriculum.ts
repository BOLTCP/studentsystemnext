// Enums
type ScheduleTimeTypeEnum = '8:00-9:30' | '9:40-11:10' | '11:20-12:50' | '13:00-14:30' | '14:40-16:10' | '16:20-17:50' | '18:00-19:30';
type DaysTypeEnum = 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday';
type ScheduleTypeEnum = 'lecture' | 'lab' | 'seminar';

//interfaces
export interface studentsSchedule {
  students_schedule_id: number;
  student_id: number;
  course_id: number;
  classroom_number?: string;
  class_group?: number;
  modified_at: Date;
  schedules_timetable_position?: number;
  course_name?: string;
  time: ScheduleTimeTypeEnum;
  teachers_email?: string;
  teachers_name?: string;
  days?: DaysTypeEnum;
  student_code?: string;
  schedule_type?: ScheduleTypeEnum;
  teacher_code?: string;
  teachers_schedule_id: number;
}