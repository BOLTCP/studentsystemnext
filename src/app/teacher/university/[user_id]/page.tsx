'use client';
import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { getUserData } from '@/src/actions/teachers';
import RenderTeacherSideBar from '@/component/RenderTeacherSideBar';
import RenderTeacherSideBarRight from '@/component/RenderTeacherSideBarRight';
import { userDetails } from '@/src/types/userdetails';
import { useRouter } from 'next/navigation';

export default function TeacherUniversity() {
  const params = useParams();
  const userId = params.user_id as string;
  const router = useRouter();
  const [userDetails, setUserDetails] = useState<userDetails | null>(null);
  const [loading, setLoading] = useState(true);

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
      }
      setLoading(false);
    }
    fetchData();
  }, [userId]);

  if (loading) {
    return <div>Ачааллаж байна...</div>;
  }

  const universityCards = [
    {
      title: 'Хөтөлбөрийн бодлого',
      description: 'Хичээлийн долоо хоногийн төлөвлөгөө, материалыг удирдана',
      route: `/teacher/course-management/${userId}`,
      bgColor: 'bg-blue-100',
      icon: '📚'
    },
    {
      title: 'Хөтөлбөрийн хичээлийн бодлого',
      description: 'Хичээлүүдийн сонголт, хичээлийн материал',
      route: `/teacher/courses/${userId}`,
      bgColor: 'bg-green-100',
      icon: '📖'
    },
    {
      title: 'Багшийн хичээлийн оноогдол',
      description: 'Мэргэжлийн сонголт, хичээлийн хуваарилал',
      route: `/teacher/majors/${userId}`,
      bgColor: 'bg-purple-100',
      icon: '🎓'
    },
    {
      title: 'Хичээл сонголт ба хуваарийн бодлого',
      description: 'Хичээлийн хуваарь төлөвлөгөө, өрөөний сонголт',
      route: `/teacher/scheduler/${userId}`,
      bgColor: 'bg-orange-100',
      icon: '📅'
    }
  ];

  return (
    <div className="h-screen w-full bg-[#E3F2FD] flex flex-col">
      <nav className="text-white text-3xl items-center justify-center h-16 bg-[#1e88e5] flex outline-1 outline-gray-300">
        <h1 className="text-2xl font-bold">Тэнхим</h1>
      </nav>
      
      <div className="w-auto h-[calc(100vh-4rem)] flex flex-row">
        {userDetails && <RenderTeacherSideBar userId={`${userDetails.user.user_id}`} />}
        <div className="m-6 w-full items-start justify-start flex flex-col">
          <div className="bg-white p-6 rounded-lg shadow-lg w-full">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Тэнхимийн удирдлага</h2>
            <p className="text-gray-600 mb-8">
              Доорх функцүүдээс сонгоно уу:
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
              {universityCards.map((card, index) => (
                <button
                  key={index}
                  onClick={() => router.push(card.route)}
                  className={`${card.bgColor} p-6 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer text-left`}
                >
                  <div className="text-4xl mb-3">{card.icon}</div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{card.title}</h3>
                  <p className="text-gray-600 text-sm">{card.description}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
        {userDetails && <RenderTeacherSideBarRight teacher={userDetails.teacher} />}
      </div>
    </div>
  );
}
