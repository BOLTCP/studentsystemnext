'use client';
import { useState, useEffect, useRef, useLayoutEffect } from 'react';
import { useParams } from 'next/navigation';
import Image, { StaticImageData } from 'next/image';
import { getUserData } from '@/src/actions/students';
import { ShowAttribution, HideAttribution } from '@/component/renderAttribution';
import RenderSideBar from '../../../../../component/RenderSideBar';
import RenderRightSideBar from '../../../../../component/RenderSideBarRight';
import { userDetails } from '@/src/types/userdetails';
import { overflowIndicator } from '@/src/lib/utils';
import { courses } from '@/src/generated/prisma/browser';
import curriculum from '../../../../public/curriculum.png'
import assignments from '../../../../public/assignments.png';
import discussion from '../../../../public/discussion.png';
import grades from '../../../../public/grade.png';
import meet from '../../../../public/meet.png';
import updownarrows from '../../../../public/updownarrows.png';

const separatorLineStyle = "w-full outline outline-[1px] outline-gray-300";
const iconsStyle = "w-1/2 p-1 rounded-md hover:cursor-pointer hover:bg-gray-300";

export default function StudentDashboard() {
  const params = useParams();
  const userId = params.user_id as string;
  const [studCourses, setStudCourses] = useState<any[] | null>(null);
  const [userDetails, setUserDetails] = useState<userDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const { elementRef, isOverflowing } = overflowIndicator();

  useEffect(() => {
    async function LoginUser() {  
      const result = await getUserData(userId);
      if (result.status === 200) {
        setLoading(false);
        setStudCourses(result.data?.studCourses);
        setUserDetails({
          user: result.data?.user,
          userpreferences: result.data?.preferences,
          student: result.data?.student,
          major: result.data?.major,
          department: result.data?.department,
          departmentsofeducation: result.data?.edDepartment,
          course: result.data?.studCourses,
        });
      };
    };
    LoginUser();
  }, []);

  console.log((userDetails?.major));

  const renderBody = () => {
    if (loading) {
      return <div data-label="loading-container">Loading user details...</div>;
    }

    if (studCourses) {
      return (
        <div ref={elementRef} data-label="dashboard-courses-card-grid" className="transition-all relative w-full h-[50%] p-4 grid grid-cols-[repeat(auto-fit,minmax(15vw,1fr))] content-start gap-6 items-start justify-start text-black overflow-y-auto no-scrollbar">
          {Array.from(studCourses).map((course: userDetails['course']) => 
            <div key={`${course?.course_id}`} data-label="student-dashboard-courses-card"
              className="aspect-4/3 bg-white outline-2 outline-gray-200 rounded-lg shadow-xl p-4 flex flex-col items-center justify-start"
            >
              <div data-label="student-dashboard-courses-picture" className="h-1/2 w-full mb-4 flex items-center justify-center">
                <Image src={curriculum} alt="curriculum" data-label='student-courses-picture' className="w-full h-full"/>
              </div>
              <hr className={separatorLineStyle}></hr>
              <div data-label="students-major-and-course-group" className="w-full mt-4 mb-4 flex flex-col items-start justify-start">
                <div data-label="student-dashboard-courses-card-label" className="w-full truncate">{course?.course_name}</div>
                <div data-label="student-dashboard-courses-card-label">{course?.course_code}</div>
              </div>
              <div data-label="student-courses-action-icons" className="w-full grid grid-cols-[repeat(auto-fit,minmax(50px,1fr))] items-center justify-items-center">
                <Image onMouseEnter={() => ShowAttribution(
                  'Assignment icons created by Ahmad Roaayala - Flaticon',
                  ' https://www.flaticon.com/free-icons/assignment'
                  )}
                  onMouseLeave={() => HideAttribution()}
                  src={assignments} alt="assignment" className={iconsStyle} />
                <Image onMouseEnter={() => ShowAttribution(
                      'Add icons created by Freepik - Flaticon',
                      ' https://www.flaticon.com/free-icon/add-user_748137?term=add+person&page=1&position=1&origin=search&related_id=748137'
                      )}
                      onMouseLeave={() => HideAttribution()}
                      src={discussion} alt="assignment" className={iconsStyle} />
                <Image onMouseEnter={() => ShowAttribution(
                      'Add icons created by Freepik - Flaticon',
                      ' https://www.flaticon.com/free-icon/add-user_748137?term=add+person&page=1&position=1&origin=search&related_id=748137'
                      )}
                      onMouseLeave={() => HideAttribution()}
                      src={meet} alt="assignment" className={iconsStyle} />
                <Image onMouseEnter={() => ShowAttribution(
                      'Add icons created by Freepik - Flaticon',
                      ' https://www.flaticon.com/free-icon/add-user_748137?term=add+person&page=1&position=1&origin=search&related_id=748137'
                      )}
                      onMouseLeave={() => HideAttribution()}
                      src={grades} alt="assignment" className={iconsStyle} />
                </div>
            </div>
          )}
          {isOverflowing && 
            <Image onMouseEnter={() => ShowAttribution(
              'Sort icons created by Dave Gandy - Flaticon',
              ' https://www.flaticon.com/free-icon/sort-arrows-couple-pointing-up-and-down_25756?term=up+and+down&page=1&position=10&origin=search&related_id=25756'
              )}
              onMouseLeave={() => HideAttribution()}
              src={updownarrows} alt="assignment" className="sticky right-0 bottom-0 w-10 opacity-20" />
          }
        </div>
      );
    }

    return <div className="no-data-container">Unable to load user details.</div>;
  };

  return (
    <div data-label="student-dashboard-container-layout" className="h-min-screen w-full bg-[#E3F2FD] flex flex-col">
      <nav data-label="dashboard-nav" className="text-white text-3xl items-center justify-center h-16 bg-[#1e88e5] flex outline-1 outline-gray-300">
        <h1 data-label="nav-title" className="text-2xl font-bold">Хянах Самбар</h1>
      </nav>
      
      <div data-label="dashboard-body" className="w-auto h-[calc(100vh-4rem)] flex flex-row">
        {userDetails && <RenderSideBar userId = {`${userDetails.user.user_id}`}/>}
        <div data-label="dashboard-main-content" className="m-6 w-full items-start justify-start flex flex-col">
          {renderBody()}
        </div>
        {userDetails && <RenderRightSideBar student = {userDetails.student}/>}
        <div id="hover-attribution" data-label="hover-attribution hidden">
        </div>
      </div>
    
    </div>
  );
};
