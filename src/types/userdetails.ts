// Enums
const uRTranslate: Record<string, string> = {
  'student': 'сурагч',
  'university_student': 'оюутан',   
  'teacher': 'багш',
  'staff': 'ажилтан',
};
type UserRoleEnum = 'student' | 'teacher' | 'staff';
const gTranslate: Record<string, string> = {
  'male': 'эрэгтэй',
  'female': 'эмэгтэй',
  'other': 'бусад',
};
type GenderEnum = 'male' | 'female' | 'other';
const mTranslate: Record<string, string> = {
  'married': 'гэрлэсэн',
  'not_married': 'гэрлээгүй',
};
type MarriedEnum = 'single' | 'married' | 'divorced' | 'widowed';
const mSTranslate: Record<string, string> = {
  'served': 'төгссөн',
  'not_served': 'чөлөөлөгдсөн',
};
type MilitaryServiceEnum = 'served' | 'not_served';
type DisabledEnum = 'yes' | 'no';
type AdditionalRolesEnum = 'байхгүй' | 'club_leader' | 'club_member';
const yCTranslate: Record<string, string> = {
  'freshman': '1-р курс',
  'sophomore': '2-р курс',
  'junior': '3-р курс',
  'senior': '4-р курс', 
}
type YearClassificationEnum = 'freshman' | 'sophomore' | 'junior' | 'senior';
type StudentIsActiveEnum = 'studying' | 'graduated' | 'suspended' | 'expelled';
const sCTranslate: Record<string, string> = {
  'firstSemester': '1-р семестер',
  'secondSemester': '2-р семестер',
};
type SemesterSpecificationEnum = 'firstSemester' | 'secondSemester';
const iATranslate: Record<string, string> = {
  'is_working': 'ажиллаж байгаа',
  'retired': 'тэтгэвэрт гарсан',
  'suspended': 'цуцлагдсан',
  'graduated': 'төгссөн',
  'studying': 'суралцаж байгаа',
  'expelled': 'хасагдсан',
  'transferred': 'шилжсэн',
  'on_leave': 'амралтанд гарсан',
  'dismissed': 'халагдсан',
};
type IsActiveEnum = 'is_working' | 'retired' | 'suspended';
type MajorTypeEnum = 'undergraduate' | 'graduate';
type SignUpsEnum = 'admissions_open' | 'admissions_closed';
type ScheduleTimeTypeEnum = '8:00-9:30' | '9:40-11:10' | '11:20-12:50' | '13:00-14:30' | '14:40-16:10' | '16:20-17:50' | '18:00-19:30';
type DaysTypeEnum = 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday';
type ScheduleTypeEnum = 'lecture' | 'lab' | 'seminar';

// Interfaces
interface AuthUser {
  user_id: number;
  login_name: string;
  password_hash: string;
  profile_picture?: string;
  registry_number: string;
  user_role: UserRoleEnum;
  fname: string;
  lname: string;
  birthday: Date;
  gender: GenderEnum;
  citizenship: string;
  state_city: string;
  town_district: string;
  valid_address: string;
  state_city_living: string;
  town_district_living: string;
  valid_address_living: string;
  postal_address?: string;
  home_phone_number?: string;
  phone_number: string;
  phone_number_emergency: string;
  country: string;
  ethnicity: string;
  social_background: string;
  state_city_of_birth: string;
  town_district_of_birth: string;
  place_of_birth: string;
  education: string;
  current_academic_degree: string;
  profession?: string;
  profession_certification?: string;
  f_passport_number?: string;
  married: MarriedEnum;
  military_service: MilitaryServiceEnum;
  pensions_established?: string;
  additional_notes?: string;
  blood_type?: string;
  drivers_certificate?: string;
  drivers_certificate_number?: string;
  disabled: DisabledEnum;
  is_active?: boolean;
  email?: string;
  created_at: Date;
  family_tree_name: string;
  passport?: string;
}

interface Userpreferences {
  user_preferences_id: number;
  user_id: number;
  app_theme: string;
}

interface Student {
  student_id: number;
  user_id: number;
  student_club_id?: number;
  additional_roles: AdditionalRolesEnum;
  student_code: string;
  student_email: string;
  student_file?: any; // Json
  enrollment_number: number;
  enrollment_year: number;
  year_classification: YearClassificationEnum;
  is_active?: StudentIsActiveEnum;
  current_academic_degree: string;
  academic_degree_file?: string;
  major_id: number;
  created_at?: Date;
  contracts?: any; // Json
  department_id?: number;
  is_curriculum_closed: boolean;
  semester_specification?: SemesterSpecificationEnum;
  photo: string;
}

interface Studentsschedule {
  students_schedule_id: number;
  student_id: number;
  course_id: number;
  classroom_number?: string;
  class_group?: number;
  modified_at: Date;
  schedules_timetable_position?: number;
  course_name?: string;
  time?: ScheduleTimeTypeEnum;
  teachers_email?: string;
  teachers_name?: string;
  days?: DaysTypeEnum;
  student_code?: string;
  schedule_type?: ScheduleTypeEnum;
  teacher_code?: string;
  teachers_schedule_id: number;
}

interface Major {
  major_id: number;
  major_name: string;
  majors_year: Date;
  majors_type: MajorTypeEnum;
  credit_unit_rate: number; // Decimal Money
  major_tuition: number; // Decimal Money
  academic_degree: string;
  total_years: number;
  total_credits_per_year: number;
  department_of_edu_id: number;
  created_at?: Date;
  exam1: number;
  exam2: number;
  majors_description: string;
  description_brief?: string;
  qualifications?: any; // Json
  qualifications1?: string;
  qualifications2?: string;
  sign_ups: SignUpsEnum;
  department_id: number;
  recommended_curriculum?: any; // Json
  recommended_curriculum1?: any; // Json
}

interface Department {
  department_id: number;
  department_name: string;
  department_code: string;
  department_email: string;
  number_of_staff?: number;
  logo: string;
  created_at?: Date;
  department_of_edu_id: number;
}

interface Departmentsofeducation {
  departments_of_education_id: number;
  ed_department_name: string;
  ed_department_code: string;
  teachers?: any; // Json
}

interface Teacher {
  teacher_id: number;
  user_id: number;
  teacher_code: string;
  teacher_email: string;
  certificate?: string;
  profession: string;
  academic_degree: string;
  job_title?: string;
  is_active: IsActiveEnum;
  job_description: string;
  departments_of_education_id: number;
  department_id?: number;
  is_major_planning_closed?: boolean;
  is_course_planning_closed?: boolean;
}

interface Teachersschedule {
  classroom_id?: number;
  students?: number;
  teacher_id: number;
  course_id: number;
  major_id: number;
  teacher_name: string;
  teachers_email: string;
  schedule_type?: ScheduleTypeEnum;
  time: ScheduleTimeTypeEnum;
  course_planning_id: number;
  days: DaysTypeEnum;
  teachers_schedule_id: number;
  created_at: Date;
  course_name: string;
  classroom_capacity?: number;
  classroom_type?: string; // Assuming string
  classroom_number?: string;
  schedules_timetable_position: number;
  course_code?: string;
}

interface Teachersmajorplanning {
  teacher_major_id: number;
  teacher_id: number;
  academic_degree_of_major: string;
  major_name: string;
  major_id: number;
  credit: number;
  department_id: number;
  created_at?: Date;
  department_of_educations_id: number;
}


interface Teacherscourseplanning {
  teacher_course_planning_id: number;
  teacher_id: number;
  major_name: string;
  major_id: number;
  course_name: string;
  credit: number;
  course_id: number;
  department_id: number;
  created_at?: Date;
  department_of_edu_id: number;
  course_code: string;
  teacher_major_id: number;
  course_length: number;
}

interface Studentcurriculum {
  student_curriculum_id: number;
  student_id: number;
  credit?: number;
  student_curriculum_year: Date;
  modified_at?: Date;
  students_curriculum?: any; // Json
  student_code: string;
}

interface Course {
  course_id: number;
  course_name: string;
  course_code: string;
  course_type: string; // course_type_enum
  course_year: string;
  total_credits: number;
  major_id: number;
  description: string;
  course_season: string; // course_season_type_enum
  times_per_week?: number;
}

export interface userDetails {
  // Common user details
  user: AuthUser 
  userpreferences?: Userpreferences;
  department?: Department;
  departmentsofeducation?: Departmentsofeducation;

  // Student related details
  student?: Student 
  major?: Major;
  studentcurriculum?: Studentcurriculum;
  studentsschedule?: Studentsschedule[];

  // Teacher related details
  teacher?: Teacher 
  teachersschedule?: Teachersschedule[];
  teachersmajorplanning?: Teachersmajorplanning[];
  teacherscourseplanning?: Teacherscourseplanning[];

  // Courses associated with the students and teachers
  course?: Course;
}

export { gTranslate, uRTranslate, iATranslate, yCTranslate, sCTranslate, mSTranslate, mTranslate };