'use client';
import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { getUserData } from '@/src/actions/teachers';
import { getTeacherCourseManagement } from '@/src/actions/teachers/courseManagement';
import RenderTeacherSideBar from '@/component/RenderTeacherSideBar';
import RenderTeacherSideBarRight from '@/component/RenderTeacherSideBarRight';
import { userDetails } from '@/src/types/userdetails';

export default function TeacherCourseManagement() {
  const params = useParams();
  const userId = params.user_id as string;
  const [userDetails, setUserDetails] = useState<userDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [courseWeeks, setCourseWeeks] = useState<any[]>([]);
  const [courseMaterials, setCourseMaterials] = useState<any[]>([]);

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
          const courseMgmt = await getTeacherCourseManagement(result.data.teacher.teacher_id);
          if (courseMgmt.status === 200) {
            setCourseWeeks(courseMgmt.data?.courseWeeks || []);
            setCourseMaterials(courseMgmt.data?.courseMaterials || []);
          }
        }
      }
      setLoading(false);
    }
    fetchData();
  }, [userId]);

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
            <h2 className="text-xl font-bold mb-4">Хичээлийн долоо хоногийн төлөвлөгөө</h2>
            <p className="text-gray-600">
              Энэ хуудсанд багш хичээлийн долоо хоногийн төлөвлөгөө, материалыг удирдана.
            </p>
            <div className="mt-4 p-4 bg-gray-100 rounded">
              <p className="text-sm text-gray-500">
                TODO: Drag-and-drop интерфейс, файл upload, долоо хоногийн материал удирдлага
              </p>
            </div>
          </div>
        </div>
        {userDetails && <RenderTeacherSideBarRight teacher={userDetails.teacher} />}
      </div>
    </div>
  );
}
