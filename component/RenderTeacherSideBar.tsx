import React, { useState, useEffect } from 'react';
import { ShowAttribution, HideAttribution } from './renderAttribution';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { userDetails } from '@/src/types/userdetails';
import { GetFileBase64 } from '@/src/actions/filerecieve';
import { getUserData } from '@/src/actions/teachers';

//Icons
import dashboard from '../src/public/dashboard.png';
import degrees from '../src/public/degrees.png';
import calendar from '../src/public/calendar.png';
import universityClubs from '../src/public/universityClubs.png';
import notificationBell from '../src/public/notification-bell.png';
import settingsIcon from '../src/public/settings.png';
import logoutIcon from '../src/public/logout.png';

const iconsStyle="w-10 hover:cursor-pointer hover:bg-gray-300";
const userDetTitle = "text-center mt-1 mb-1 w-full";
const listItemStyle = "w-full h-auto p-2 items-center justify-center flex flex-col hover:cursor-pointer hover:bg-gray-300 rounded-md";
const buttonStyle = "w-full h-auto items-center justify-center flex flex-col gap-1 text-black hover:cursor-pointer hover:bg-gray-300 rounded-md";
const separatorLineStyle = "w-4/5 outline outline-[1px] outline-gray-300";

export default function RenderTeacherSideBar({ userId }: { userId: string }) {
  const router = useRouter();
  const [userDetails, setUserDetails] = useState<userDetails | null>(null);
  const [hideCurrIcon, setHideCurrIcon] = useState<number>(99);
  const [showDepartmentDropdown, setShowDepartmentDropdown] = useState<boolean>(false);

  const [imgData, setImgData] = useState<any | null>(null);
  const [refreshData, setRefreshData] = useState<boolean>(false);

  const [isLoading, setIsLoading] = useState<boolean>(true);

  console.log(hideCurrIcon);

  useEffect(() => {
    const bc = new BroadcastChannel('pfp_sync');
    bc.onmessage = (event) => {
      if (event.data === true) {
        setRefreshData(true);
      }
    };
    return () => {
      bc.close();
    };
  }, []);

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
  }, [refreshData, userId]);
  

  useEffect(() => {
    const photo = userDetails?.user?.profile_picture;
    if (photo) {
      async function fetchData() {
        try {
          const base64 = await GetFileBase64(photo!);
          setImgData(base64);
          setIsLoading(false);
          setRefreshData(false);
        } catch (error) {
          console.error("S3 Fetch Failed:", error);
        }; 
      }; 
      fetchData();
    }
  }, [userDetails?.user?.profile_picture]);

  const handleLogout = () => {
    router.push('/');
  };

  return (
    <div data-label="dashboard-sidebar" className="w-40 flex-shrink-0 bg-white h-[calc(100vh-4rem)] items-center justify-start flex flex-col border-gray-300 overflow-y-auto">
      <div data-label="sidebar-header" className="mt-4 mb-4 p-1 h-auto flex-shrink-0 w-auto items-center justify-center flex hover:cursor-pointer hover:bg-gray-300 rounded-md ">
        {isLoading ? (
          <div className="w-20 h-20 rounded-full bg-gray-200 animate-pulse"
               onClick={() => userDetails && router.push(`/teacher/profile/${userDetails.user.user_id}`)}/>
          ) : (
            <img src={imgData || ''} 
             className="rounded-full w-20 h-20"
             alt="Logo"
             onClick={() => userDetails && router.push(`/teacher/profile/${userDetails.user.user_id}`)}
          />
          )
        }
      </div>
      <div className={separatorLineStyle}></div>
      <ul data-label="sidebar-list" className="w-full h-auto pl-2 pr-2 flex flex-col items-center justify-start mt-2 gap-4">
        
        {
          hideCurrIcon !== 0 && 
          <div data-label="sidebar-item" className={`${listItemStyle}`}>
            <button onMouseEnter={() => ShowAttribution(
                    "Dashboard icons created by Those Icons - Flaticon",
                    " https://www.flaticon.com/free-icon/dashboard_481270?term=dashboard&page=1&position=60&origin=search&related_id=481270"
                    )} 
                    onMouseLeave={() => HideAttribution()}
                    onClick={() => {router.push(`/teacher/dashboard/${userDetails?.user.user_id}`);}}
                    data-label={`sidebar-link`} className={`${buttonStyle}`}>

            <Image className={iconsStyle} src={dashboard}
            //Icon source from 
            //https://www.flaticon.com/free-icon/dashboard_481270?term=dashboard&page=1&position=60&origin=search&related_id=481270
                title="Icon by Freepik - Flaticon"
                alt="UserIcon"
                data-label={`sidebar-list-icon`}
            />
              Хянах самбар
            </button>
          </div>
        }

        {
          hideCurrIcon !== 1 &&
          <div data-label="sidebar-item" className={`${listItemStyle}`}>
            <button onMouseEnter={() => ShowAttribution(
                    "Degree icons created by Pixel perfect - Flaticon",
                    " https://www.flaticon.com/free-icon/degrees_3424711?term=university+program&page=1&position=4&origin=search&related_id=3424711"
                    )}
                    onMouseLeave={() => HideAttribution()}
                    onClick={() => {setShowDepartmentDropdown(!showDepartmentDropdown);}}
                    data-label={`sidebar-link`} className={`${buttonStyle}`}>
              <Image className={iconsStyle} src={degrees}
              //Icon source from 
              //https://www.flaticon.com/free-icon/degrees_3424711?term=university+program&page=1&position=4&origin=search&related_id=342471
              //Degree icons created by Pixel perfect - Flaticon
              alt="IntoUniversity"
              data-label={`sidebar-list-icon`}
              /> 
              Их сургууль
            </button>
          </div>
        }

        {showDepartmentDropdown && (
          <div className="w-full pl-2 pr-2 flex flex-col items-start justify-start ml-2">
            <div className="w-full border border-gray-400 rounded-md bg-gray-50">
             <button 
                onClick={() => router.push(`/teacher/university/${userId}`)}
                className="w-full text-left p-2 text-sm hover:bg-gray-200 rounded-t-md"
              >
                Тэнхим
              </button>
             <button 
                onClick={() => router.push(`/teacher/majors/${userId}`)}
                className="w-full text-left p-2 text-sm hover:bg-gray-200 rounded-t-md"
              >
                Хөтөлбөрийн бодлого
              </button>
              <div className="border-t border-gray-400"></div>
              <button 
                onClick={() => router.push(`/teacher/courses/${userId}`)}
                className="w-full text-left p-2 text-sm hover:bg-gray-200"
              >
                Хөтөлбөрийн хичээлийн бодлого
              </button>
              <div className="border-t border-gray-400"></div>
              <button 
                onClick={() => router.push(`/teacher/course-management/${userId}`)}
                className="w-full text-left p-2 text-sm hover:bg-gray-200"
              >
                Багшийн хичээлийн оноогдол
              </button>
              <div className="border-t border-gray-400"></div>
              <button 
                onClick={() => router.push(`/teacher/scheduler/${userId}`)}
                className="w-full text-left p-2 text-sm hover:bg-gray-200 rounded-b-md"
              >
                Хичээл сонголт ба хуваарийн бодлого
              </button>
            </div>
          </div>
        )}

        {
          hideCurrIcon !== 2 &&
          <div data-label="sidebar-item" className={`${listItemStyle}`}>
          <button onMouseEnter={() => ShowAttribution(
                  "Semester icons created by kmg design - Flaticon",
                  " https://www.flaticon.com/free-icon/calendar_3172207?term=semester&page=1&position=6&origin=tag&related_id=3172207")}
                  onMouseLeave={() => HideAttribution()}
                  onClick={() => {router.push(`/teacher/courses`);}} 
                  data-label={`sidebar-link`} className={`${buttonStyle}`}>
          <Image className={iconsStyle} src={calendar}
          //Icon source from 
          //https://www.flaticon.com/free-icon/calendar_3172207?term=semester&page=1&position=6&origin=tag&related_id=3172207
          //Semester icons created by kmg design - Flaticon
              alt="Calendar"
              data-label={`sidebar-list-icon`}
          /> 
            Хичээлүүд
          </button>
        </div>
        }
        {
          hideCurrIcon !== 3 &&
          <div data-label="sidebar-item" className={`${listItemStyle}`}>
          <button onMouseEnter={() => ShowAttribution(
                  "University icons created by Freepik - Flaticon",
                  " https://www.flaticon.com/free-icon/university_2825156?term=university+clubs&page=1&position=8&origin=search&related_id=2825156"
                  )}
                  onMouseLeave={() => HideAttribution()}
                  onClick={() => {router.push(`/teacher/students`);}} 
                  data-label={`sidebar-link`} className={`${buttonStyle}`}>
            <Image className={iconsStyle} src={universityClubs}
            //Icon source from 
            //https://www.flaticon.com/free-icon/university_2825156?term=university+clubs&page=1&position=8&origin=search&related_id=2825156
            //University icons created by Freepik - Flaticon
            alt="StudentClubs"
            data-label={`sidebar-list-icon`}
            /> 
            Оюутнууд
          </button>
        </div>
        }
        {
          hideCurrIcon !== 4 &&
          <div data-label="sidebar-item" className={`${listItemStyle}`}>
          <button onMouseEnter={() => ShowAttribution(
                  "Notification bell icons created by Mayor Icons - Flaticon",
                  " https://www.flaticon.com/free-icon/notification-bell_7322146?term=school+bell&page=1&position=6&origin=search&related_id=7322146"
                  )}      
                  onMouseLeave={() => HideAttribution()}
                  onClick={() => {setHideCurrIcon(4); router.push(`/teacher/notifications`);}} 
                  data-label={`sidebar-link`} className={`${buttonStyle}`}>
            <Image className={iconsStyle} src={notificationBell}
            //Icon source from 
            //https://www.flaticon.com/free-icon/notification-bell_7322146?term=school+bell&page=1&position=6&origin=search&related_id=7322146
            //Notification bell icons created by Mayor Icons - Flaticon
            alt="Notifications"
            data-label={`sidebar-list-icon`}
            /> 
            Сонордуулага
          </button>
        </div>
        }
        {
          hideCurrIcon !== 5 &&
          <div data-label="sidebar-item" className={`${listItemStyle}`}>
          <button onMouseEnter={() => ShowAttribution(
                  "Settings icons created by srip - Flaticon",
                  "https://www.flaticon.com/free-icon/settings_900797?term=settings&page=1&position=11&origin=search&related_id=900797"
                  )}    
                  onMouseLeave={() => HideAttribution()}
                  onClick={() => {setHideCurrIcon(5);}} 
                  data-label={`sidebar-link`} className={`${buttonStyle}`}>
            <Image width={30} height={30} src={settingsIcon}
            //Icon source from 
            //https://www.flaticon.com/free-icon/settings_900797?term=settings&page=1&position=11&origin=search&related_id=900797
            //Settings icons created by srip - Flaticon
            alt="Settings"
            data-label={`sidebar-list-icon`}
            /> 
            Тохиргоо
          </button>
        </div>
        }
          
        {
          hideCurrIcon !== 6 &&
          <div data-label="sidebar-item" className={`${listItemStyle}`}>
          <button onMouseEnter={() => ShowAttribution(
                  "Logout icons created by Pixel perfect - Flaticon",
                  " https://www.flaticon.com/free-icon/logout_1828427?term=log+out&page=1&position=5&origin=search&related_id=1828427"
                  )}
                  onMouseLeave={() => HideAttribution()}
                  onClick={()=>{setHideCurrIcon(6); handleLogout();}} 
                  data-label={`sidebar-link`} className={`${buttonStyle}`}>
            <Image width={30} height={30} src={logoutIcon}
            //Icon source from 
            //https://www.flaticon.com/free-icon/logout_1828427?term=log+out&page=1&position=5&origin=search&related_id=1828427
            //Logout icons created by Pixel perfect - Flaticon
            alt="IntoUniversity"
            data-label={`sidebar-list-icon`}
            /> 
            Гарах
          </button>
        </div>
        }
      </ul>

      <div id="hover-attribution" className="text-black absolute bottom-0 left-0 border border-gray-300 bg-white rounded-md width-auto text-sm"></div>
    </div>

  );
}
