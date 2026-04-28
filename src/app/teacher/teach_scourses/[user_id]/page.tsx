'use client';
import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { getUserData } from '@/src/actions/teachers';
import { getTeachersSelectedCourses, removeCourseFromTeacher } from '@/src/actions/teachers/courses';
import RenderTeacherSideBar from '@/component/RenderTeacherSideBar';
import RenderTeacherSideBarRight from '@/component/RenderTeacherSideBarRight';
import { userDetails } from '@/src/types/userdetails';

export default function TeacherSelectedCourses() {
  const params = useParams();
  const userId = params.user_id as string;
  const [userDetails, setUserDetails] = useState<userDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [teachersCourses, setTeachersCourses] = useState<any[]>([]);
  const [selectedMajor, setSelectedMajor] = useState<string>('');
  const [totalCredits, setTotalCredits] = useState(0);
  const [isRemoveSuccess, setIsRemoveSuccess] = useState(false);
  const [removedCourse, setRemovedCourse] = useState<any>(null);

  useEffect(() => {
    async function fetchData() {
      const result = await getUserData(userId);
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
          const courses = await getTeachersSelectedCourses(result.data.teacher.teacher_id);
          if (courses.status === 200) {
            setTeachersCourses(courses.data?.teachersCourses || []);
            setTotalCredits(courses.data?.totalCredits || 0);
          }
        }
      }
      setLoading(false);
    }
    fetchData();
  }, [userId]);

  const handleRemoveCourse = async (course: any) => {
    const result = await removeCourseFromTeacher(course.teacher_course_planning_id);
    if (result.status === 200) {
      setTeachersCourses(teachersCourses.filter(c => c.teacher_course_planning_id !== course.teacher_course_planning_id));
      setRemovedCourse(course);
      setIsRemoveSuccess(true);
      setTotalCredits(totalCredits - (course.credit || 0));
    }
  };

  const closeMessage = () => {
    setIsRemoveSuccess(false);
    setRemovedCourse(null);
  };

  if (loading) {
    return <div>Ачааллаж байна...</div>;
  }

  const filteredCourses = selectedMajor 
    ? teachersCourses.filter(c => c.major_name === selectedMajor)
    : teachersCourses;

  return (
    <div className="h-screen w-full bg-[#E3F2FD] flex flex-col">
      <nav className="text-white text-3xl items-center justify-center h-16 bg-[#1e88e5] flex outline-1 outline-gray-300">
        <h1 className="text-2xl font-bold">Сонгосон хичээлүүд</h1>
      </nav>
      
      <div className="w-auto h-[calc(100vh-4rem)] flex flex-row">
        {userDetails && <RenderTeacherSideBar userId={`${userDetails.user.user_id}`} />}
        <div className="m-6 w-full items-start justify-start flex flex-col">
          <div className="bg-white p-6 rounded-lg shadow-lg w-full">
            {isRemoveSuccess && (
              <div 
                onClick={closeMessage}
                className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50 cursor-pointer"
              >
                <div className="bg-white p-8 rounded-lg shadow-lg text-center">
                  <div className="bg-green-100 text-green-800 p-4 rounded mb-4">
                    <p className="font-bold">{removedCourse?.course_name} хичээлийг амжилттай хаслаа!</p>
                  </div>
                </div>
              </div>
            )}

            <div className="mb-6">
              <div className="grid grid-cols-2 gap-4 mb-4 p-4 bg-gray-50 rounded border border-gray-200">
                <div className="text-sm">
                  <span className="font-semibold">Салбар сургууль:</span> {userDetails?.departmentsofeducation?.ed_department_name || '-'}
                </div>
                <div className="text-sm">
                  <span className="font-semibold">Тэнхим:</span> {userDetails?.department?.department_name || '-'}
                </div>
                <div className="text-sm">
                  <span className="font-semibold">Зэрэг:</span> {userDetails?.teacher?.academic_degree || '-'}
                </div>
                <div className="text-sm">
                  <span className="font-semibold">Багшийн код:</span> {userDetails?.teacher?.teacher_code?.toUpperCase() || '-'}
                </div>
                <div className="text-sm">
                  <span className="font-semibold">Овог нэр:</span> {userDetails?.user?.fname} {userDetails?.user?.lname}
                </div>
                <div className="text-sm">
                  <span className="font-semibold">Регистрийн дугаар:</span> {userDetails?.user?.registry_number || '-'}
                </div>
              </div>

              <div className="flex items-center gap-4 mb-4">
                <label className="font-semibold">Хөтөлбөр сонгох:</label>
                <select
                  value={selectedMajor}
                  onChange={(e) => setSelectedMajor(e.target.value)}
                  className="p-2 border rounded"
                >
                  <option value="">Бүгд</option>
                  {Array.from(new Set(teachersCourses.map(c => c.major_name))).map((majorName) => (
                    <option key={majorName} value={majorName}>
                      {majorName}
                    </option>
                  ))}
                </select>
                <div className="font-semibold">
                  Нийт хичээл кредит: {totalCredits}
                </div>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse border border-black">
                <thead>
                  <tr className="bg-yellow-400 text-black font-bold">
                    <th className="border border-black p-2">№</th>
                    <th className="border border-black p-2">Хичээлийн нэр</th>
                    <th className="border border-black p-2">Хичээлийн код</th>
                    <th className="border border-black p-2">Төрөл</th>
                    <th className="border border-black p-2">Кредит</th>
                    <th className="border border-black p-2 w-8"></th>
                  </tr>
                </thead>
                <tbody>
                  {filteredCourses.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="border border-black p-4 text-center text-gray-500">
                        Хичээл сонгоогүй байна
                      </td>
                    </tr>
                  ) : (
                    filteredCourses.map((course, index) => (
                      <tr key={course.teacher_course_planning_id} className="bg-gray-50 hover:bg-gray-200">
                        <td className="border border-black p-2 text-center">{index + 1}</td>
                        <td className="border border-black p-2 text-center">{course.course_name}</td>
                        <td className="border border-black p-2 text-center">{course.course_code}</td>
                        <td className="border border-black p-2 text-center">{course.course_type}</td>
                        <td className="border border-black p-2 text-center">{course.credit}</td>
                        <td className="border border-black p-2 text-center">
                          {userDetails?.teacher?.is_course_planning_closed === false && (
                            <button
                              onClick={() => handleRemoveCourse(course)}
                              className="text-red-500 hover:text-red-700 font-bold text-xl"
                            >
                              −
                            </button>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
        {userDetails && <RenderTeacherSideBarRight teacher={userDetails.teacher} />}
      </div>
    </div>
  );
}
