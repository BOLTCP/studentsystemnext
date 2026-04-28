'use client';
import Image from 'next/image';
import { useEffect, useState, useRef } from 'react';
import { useParams } from 'next/navigation';
import { getUserData } from '@/src/actions/teachers';
import { userDetails, uRTranslate, iATranslate, gTranslate, mTranslate } from '@/src/types/userdetails';
import { fieldEmptyOrNull } from '@/src/lib/utils';
import { overflowIndicator } from '@/src/lib/utils';
import RenderTeacherSideBarRight from '../../../../../component/RenderTeacherSideBarRight';
import RenderTeacherSideBar from '../../../../../component/RenderTeacherSideBar';
import TeacherProfileCardComponent from '@/component/profile/teacherProfileCardComponent';
import TeacherProfileRoadMapComponent from '@/component/profile/teacherProfileRoadMapComponent';

//Icons 
import updownarrows from '../../../../public/updownarrows.png';
import { HideAttribution, ShowAttribution } from '@/component/renderAttribution';

const separatorLineStyle = "w-[85%] outline outline-[1px] outline-gray-300 align-center mx-auto";
const profileCardStyle = "w-full bg-white p-4 grid grid-cols-[repeat(auto-fit,minmax(15vw,1fr))] content-start gap-6 items-start justify-start text-black";

export default function TeacherProfileScreen() {
  const params = useParams();
  const userId = params.user_id as string;
  const [userDetails, setUserDetails] = useState<userDetails>(null!);
  const { elementRef, isOverflowing } = overflowIndicator();
  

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
      };
    };

    fetchData();
  }, []);

  return (
    <div data-label="profile-container-layout" className="h-full w-full bg-[#E3F2FD] flex flex-col">
      <nav data-label="dashboard-nav" className="text-white text-3xl items-center justify-center h-16 bg-[#1e88e5] flex outline-1 outline-gray-300">
        <h1 data-label="nav-title" className="text-2xl font-bold">{userDetails?.user.fname} - хувийн мэдээлэл</h1>
      </nav>

        <div className="w-auto h-[calc(100vh-4rem)] flex flex-row text-black">
          {userDetails && <RenderTeacherSideBar userId = {`${userDetails.user.user_id}`} />}
            <div ref={elementRef} className=" relative w-full h-[calc(100vh-4rem)] grid grid-cols-[repeat(auto-fit,minmax(34rem,1fr))] overflow-y-auto no-scrollbar">
             
              {isOverflowing && 
                <Image onMouseEnter={() => ShowAttribution(
                  'Sort icons created by Dave Gandy - Flaticon',
                  ' https://www.flaticon.com/free-icon/sort-arrows-couple-pointing-up-and-down_25756?term=up+and+down&page=1&position=10&origin=search&related_id=25756'
                  )}
                  onMouseLeave={() => HideAttribution()}
                  src={updownarrows} alt="assignment" className="absolute right-2 bottom-0 w-10 opacity-20" />
              }

              {userDetails?.user?.user_id && (<TeacherProfileCardComponent user_id={String(userDetails.user.user_id)} />)}
              {userDetails?.user?.user_id && (<TeacherProfileRoadMapComponent user_id={String(userDetails.user.user_id)} />)}

            </div>
          {userDetails && <RenderTeacherSideBarRight teacher = {userDetails.teacher} />}
        </div>

    </div>
  );
};
