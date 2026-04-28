'use client';
import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { getUserData } from '@/src/actions/teachers';
import { getMajorsCourses, addCourseToTeacher, removeCourseFromTeacher, getTeachersSelectedCourses } from '@/src/actions/teachers/courses';
import RenderTeacherSideBar from '@/component/RenderTeacherSideBar';
import RenderTeacherSideBarRight from '@/component/RenderTeacherSideBarRight';
import { userDetails } from '@/src/types/userdetails';

export default function TeacherCourses() {
  const params = useParams();
  const userId = params.user_id as string;
  const [userDetails, setUserDetails] = useState<userDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [majors, setMajors] = useState<any[]>([]);
  const [teachersCourses, setTeachersCourses] = useState<any[]>([]);
  const [selectedMajor, setSelectedMajor] = useState<string>('Хөтөлбөр сонгоно уу');
  const [selectedCourses, setSelectedCourses] = useState<any[]>([]);
  const [totalCredits, setTotalCredits] = useState(0);
  const [isAddSuccess, setIsAddSuccess] = useState(false);
  const [isRemoveSuccess, setIsRemoveSuccess] = useState(false);

  useEffect(() => {
    async function fetchData() {
      const result = await getUserData(userId);
      console.log('Courses getUserData result:', result);
      if (result.status === 200) {
        setUserDetails({
          user: result.data?.user,
          userpreferences: result.data?.preferences,
          teacher: result.data?.teacher,
          department: result.data?.department,
          departmentsofeducation: result.data?.edDepartment,
          course: result.data?.teachCourses,
        });

        if (result.data?.teacher) {
          const courses = await getMajorsCourses(result.data.teacher.teacher_id);
          if (courses.status === 200) {
            setMajors(courses.data?.majors || []);
            setTeachersCourses(courses.data?.teachersCourses || []);
          }

          const selected = await getTeachersSelectedCourses(result.data.teacher.teacher_id);
          if (selected.status === 200) {
            setSelectedCourses(selected.data?.teachersCourses || []);
            setTotalCredits(selected.data?.totalCredits || 0);
          }
        }
      }
      setLoading(false);
    }
    fetchData();
  }, [userId]);

  const handleAddCourse = async (course: any) => {
    if (!userDetails?.teacher || !selectedMajor || selectedMajor === 'Хөтөлбөр сонгоно уу') return;
    
    const major = majors.find((m: any) => m.major_name === selectedMajor);
    if (!major) return;

    const result = await addCourseToTeacher({
      teacherId: userDetails.teacher.teacher_id,
      courseId: course.course_id,
      majorId: major.major_id,
    });

    if (result.status === 200) {
      setTeachersCourses([...teachersCourses, course]);
      setIsAddSuccess(true);
      setTimeout(() => setIsAddSuccess(false), 3000);
    }
  };

  const handleRemoveCourse = async (teacherCoursePlanningId: number) => {
    const result = await removeCourseFromTeacher(teacherCoursePlanningId);
    if (result.status === 200) {
      setTeachersCourses(teachersCourses.filter(c => c.teacher_course_planning_id !== teacherCoursePlanningId));
      setIsRemoveSuccess(true);
      setTimeout(() => setIsRemoveSuccess(false), 3000);
    }
  };

  if (loading) {
    return <div>Ачааллаж байна...</div>;
  }

  return (
    <div className="h-screen w-full bg-[#E3F2FD] flex flex-col">
      <nav className="text-white text-3xl items-center justify-center h-16 bg-[#1e88e5] flex outline-1 outline-gray-300">
        <h1 className="text-2xl font-bold">Хичээлийн удирдлага</h1>
      </nav>
      
      <div className="w-auto h-[calc(100vh-4rem)] flex flex-row">
        {userDetails && <RenderTeacherSideBar userId={`${userDetails.user.user_id}`} />}
        <div className="m-6 w-full items-start justify-start flex flex-col">
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h2 className="text-xl font-bold mb-4">Миний хичээлүүд</h2>
            
            {isAddSuccess && (
              <div className="mb-4 p-3 bg-green-100 text-green-800 rounded">
                Хичээл амжилттай нэмлээ
              </div>
            )}
            
            {isRemoveSuccess && (
              <div className="mb-4 p-3 bg-red-100 text-red-800 rounded">
                Хичээл амжилттай устгалаа
              </div>
            )}

            <div className="mb-4">
              <label className="block font-semibold mb-2">Мэргэжил сонгох:</label>
              <select
                value={selectedMajor}
                onChange={(e) => setSelectedMajor(e.target.value)}
                className="w-full p-2 border rounded"
              >
                <option value="Хөтөлбөр сонгоно уу">Хөтөлбөр сонгоно уу</option>
                {majors.map((major: any) => (
                  <option key={major.major_id} value={major.major_name}>
                    {major.major_name}
                  </option>
                ))}
              </select>
            </div>

            <div className="mb-6">
              <h3 className="font-semibold mb-2">Сонгосон хичээлүд (Нийт кредит: {totalCredits}):</h3>
              {teachersCourses.length === 0 ? (
                <p className="text-gray-500">Хичээл сонгоогүй байна</p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {teachersCourses.map((course: any) => (
                    <div key={course.teacher_course_planning_id} className="p-4 border rounded-lg flex justify-between items-center">
                      <div>
                        <div className="font-semibold">{course.course_name}</div>
                        <div className="text-sm text-gray-600">{course.course_code}</div>
                        <div className="text-sm text-gray-600">Кредит: {course.credit}</div>
                      </div>
                      <button
                        onClick={() => handleRemoveCourse(course.teacher_course_planning_id)}
                        className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                      >
                        Устгах
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {selectedMajor && selectedMajor !== 'Хөтөлбөр сонгоно уу' && (
              <div>
                <h3 className="font-semibold mb-2">Боломжтой хичээлүүд:</h3>
                <div className="p-4 bg-gray-100 rounded">
                  <p className="text-sm text-gray-500">
                    TODO: Хичээлүдийг мэргэжлээр нь дуудаж харуулах
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
        {userDetails && <RenderTeacherSideBarRight teacher={userDetails.teacher} />}
      </div>
    </div>
  );
}
