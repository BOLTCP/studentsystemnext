'use client';
import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { getUserData } from '@/src/actions/teachers';
import { getTeacherMajors, addMajorToTeacher, removeMajorFromTeacher } from '@/src/actions/teachers/majors';
import RenderTeacherSideBar from '@/component/RenderTeacherSideBar';
import RenderTeacherSideBarRight from '@/component/RenderTeacherSideBarRight';
import { userDetails } from '@/src/types/userdetails';

export default function TeacherMajors() {
  const params = useParams();
  const userId = params.user_id as string;
  const [userDetails, setUserDetails] = useState<userDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [departmentsMajors, setDepartmentsMajors] = useState<any[]>([]);
  const [teachersMajors, setTeachersMajors] = useState<any[]>([]);
  const [isAddSuccess, setIsAddSuccess] = useState(false);
  const [isRemoveSuccess, setIsRemoveSuccess] = useState(false);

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

        if (result.data?.teacher && result.data?.department && result.data?.edDepartment) {
          const majors = await getTeacherMajors(
            result.data.teacher.teacher_id,
            result.data.department.department_id,
            result.data.edDepartment.departments_of_education_id
          );
          if (majors.status === 200) {
            setDepartmentsMajors(majors.data?.departmentsMajors || []);
            setTeachersMajors(majors.data?.teachersMajors || []);
          }
        }
      }
      setLoading(false);
    }
    fetchData();    
  }, [userId, isAddSuccess]);

  const handleAddMajor = async (major: any) => {
    if (!userDetails?.teacher || !userDetails?.department || !userDetails?.departmentsofeducation) return;
    
    const result = await addMajorToTeacher({
      teacherId: userDetails.teacher.teacher_id,
      majorId: major.major_id,
      departmentId: userDetails.department.department_id,
      departmentOfEducationId: userDetails.departmentsofeducation.departments_of_education_id,
      majorName: major.major_name,
      majorYears: major.total_years,
      majorCredits: major.total_credits_per_year,
    });

    if (result.status === 200) {
      setTeachersMajors([...teachersMajors, major]);
      setIsAddSuccess(true);
      setTimeout(() => setIsAddSuccess(false), 3000);

    }
  };

  const handleRemoveMajor = async (teacherMajorId: number) => {
    const result = await removeMajorFromTeacher(teacherMajorId);
    if (result.status === 200) {
      setTeachersMajors(teachersMajors.filter(m => m.teacher_major_id !== teacherMajorId));
      setIsRemoveSuccess(true);
      setTimeout(() => setIsRemoveSuccess(false), 3000);
      
      // Refresh data from server to ensure consistency
      if (userDetails?.teacher && userDetails?.department && userDetails?.departmentsofeducation) {
        const majors = await getTeacherMajors(
          userDetails.teacher.teacher_id,
          userDetails.department.department_id,
          userDetails.departmentsofeducation.departments_of_education_id
        );
        if (majors.status === 200) {
          setDepartmentsMajors(majors.data?.departmentsMajors || []);
          setTeachersMajors(majors.data?.teachersMajors || []);
        }
      }
    }
  };

  if (loading) {
    return <div>Ачааллаж байна...</div>;
  }

  return (
    <div className="h-screen w-full bg-[#E3F2FD] flex flex-col">
      <nav className="text-white text-3xl items-center justify-center h-16 bg-[#1e88e5] flex outline-1 outline-gray-300">
        <h1 className="text-2xl font-bold">Мэргэжлийн удирдлага</h1>
      </nav>
      
      <div className="w-auto h-[calc(100vh-4rem)] flex flex-row">
        {userDetails && <RenderTeacherSideBar userId={`${userDetails.user.user_id}`} />}
        <div className="m-6 w-full items-start justify-start flex flex-col">
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h2 className="text-xl font-bold mb-4">Миний мэргэжлүүд</h2>
            
            {isAddSuccess && (
              <div className="mb-4 p-3 bg-green-100 text-green-800 rounded">
                Мэргэжил амжилттай нэмлээ
              </div>
            )}
            
            {isRemoveSuccess && (
              <div className="mb-4 p-3 bg-red-100 text-red-800 rounded">
                Мэргэжил амжилттай устгалаа
              </div>
            )}

            <div className="w-max">
              <h3 className="font-semibold mb-2">Сонгосон мэргэжлүүд:</h3>
              {teachersMajors.length === 0 ? (
                <p className="text-gray-500">Мэргэжил сонгоогүй байна</p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {teachersMajors.map((tm: any) => (
                    <div key={tm.teacher_major_id} className="p-4 border rounded-lg flex justify-between items-center">
                      <div>
                        <div className="font-semibold">{tm.major_name}</div>
                        <div className="text-sm text-gray-600">Кредит: {tm.credit}</div>
                      </div>
                      <button
                        onClick={() => handleRemoveMajor(tm.teacher_major_id)}
                        className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                      >
                        Устгах
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div>
              <h3 className="font-semibold mb-2">Боломжтой мэргэжлүүд:</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {departmentsMajors
                  .filter((dm: any) => !teachersMajors.some((tm: any) => tm.major_id === dm.major_id))
                  .map((major: any) => (
                    <div key={major.major_id} className="p-4 border rounded-lg flex justify-between items-center">
                      <div>
                        <div className="font-semibold">{major.major_name}</div>
                        <div className="text-sm text-gray-600">{major.academic_degree}</div>
                      </div>
                      <button
                        onClick={() => handleAddMajor(major)}
                        className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
                      >
                        Нэмэх
                      </button>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>
        {userDetails && <RenderTeacherSideBarRight teacher={userDetails.teacher} />}
      </div>
    </div>
  );
}
