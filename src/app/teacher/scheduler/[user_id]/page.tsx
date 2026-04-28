'use client';
import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { getUserData } from '@/src/actions/teachers';
import { getTeacherSchedule } from '@/src/actions/teachers/scheduler';
import RenderTeacherSideBar from '@/component/RenderTeacherSideBar';
import RenderTeacherSideBarRight from '@/component/RenderTeacherSideBarRight';
import { userDetails } from '@/src/types/userdetails';

const days = ['Даваа', 'Мягмар', 'Лхагва', 'Пүрэв', 'Баасан'];
const hours = [1, 2, 3, 4, 5, 6, 7, 8, 9];

export default function TeacherScheduler() {
  const params = useParams();
  const userId = params.user_id as string;
  const [userDetails, setUserDetails] = useState<userDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [teachersSchedule, setTeachersSchedule] = useState<any[]>([]);
  const [availableClassrooms, setAvailableClassrooms] = useState<any[]>([]);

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
          const schedule = await getTeacherSchedule(result.data.teacher.teacher_id);
          if (schedule.status === 200) {
            setTeachersSchedule(schedule.data?.teachersSchedule || []);
            setAvailableClassrooms(schedule.data?.availableClassrooms || []);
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
        <h1 className="text-2xl font-bold">Хуваарь төлөвлөгөө</h1>
      </nav>
      
      <div className="w-auto h-[calc(100vh-4rem)] flex flex-row">
        {userDetails && <RenderTeacherSideBar userId={`${userDetails.user.user_id}`} />}
        <div className="m-6 w-full items-start justify-start flex flex-col">
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h2 className="text-xl font-bold mb-4">Хичээлийн хуваарь</h2>
            <p className="text-gray-600 mb-4">
              Багш хичээлийн хуваарь төлөвлөх, өрөө сонгох боломжтой.
            </p>
            
            <div className="overflow-x-auto">
              <table className="min-w-full border-collapse border border-gray-300">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="border border-gray-300 p-2">Цаг</th>
                    {days.map(day => (
                      <th key={day} className="border border-gray-300 p-2">{day}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {hours.map(hour => (
                    <tr key={hour}>
                      <td className="border border-gray-300 p-2 font-semibold">{hour}-р цаг</td>
                      {days.map(day => {
                        const schedule = teachersSchedule.find(
                          s => s.schedules_timetable_position === hour && s.days === day
                        );
                        return (
                          <td key={`${day}-${hour}`} className="border border-gray-300 p-2">
                            {schedule ? (
                              <div className={`p-2 rounded ${
                                schedule.schedule_type === 'Lecture' ? 'bg-yellow-200' : 'bg-blue-200'
                              }`}>
                                <div className="font-semibold">{schedule.course_name}</div>
                                <div className="text-sm">{schedule.classroom_number || 'Өрөөгүй'}</div>
                              </div>
                            ) : (
                              <div className="p-2 text-gray-400">-</div>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-4 p-4 bg-gray-100 rounded">
              <p className="text-sm text-gray-500">
                TODO: Drag-and-drop интерфейс, өрөө сонгох, хуваарь хадгалах
              </p>
            </div>
          </div>
        </div>
        {userDetails && <RenderTeacherSideBarRight teacher={userDetails.teacher} />}
      </div>
    </div>
  );
}
