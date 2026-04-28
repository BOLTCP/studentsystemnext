'use client';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { ShowAttribution, HideAttribution } from './renderAttribution';
import { saveSideBarState } from '@/src/lib/utils';
import { useRouter } from 'next/navigation';
import { userDetails } from '@/src/types/userdetails';
import { schedulesTime, periodsOfSchedules } from '@/src/types/time'; 
import { sidebarStateNumber, convertRawMilitaryToStandard } from '@/src/lib/utils';
import { getTeacherTodaySchedule } from '@/src/actions/SideBars/teacherRsidebar';

//Icons
import StudentSystemLoginScreenLogo from '../src/public/StudentSystemLoginScreenLogo.png'
import classroomIcon from '../src/public/classroom.png';
import todoListIcon from '../src/public/toDoList.png'
import settingsIcon from '../src/public/settings.png'
import logoutIcon from '../src/public/logout.png'
import retractRightIcon from '../src/public/retractRightIcon.png'

interface sidebarProps {
  teacher: userDetails['teacher'];
}

const iconsStyle = "w-10";
const iconsStyleSL = "w-10 hover:cursor-pointer hover:bg-gray-300";
const todoContainerStyle = "w-full h-auto bg-teal-200 pl-2 pr-2 text-black text-wrap pt-2 flex flex-row items-center gap-2 hover:-translate-y-1 transition-transform duration-300 hover:brightness-90 rounded-md";
const scheduleType: Record<string, string> = { 
                    "Laboratory": `w-full h-auto bg-[#4a90e2] pl-2 pr-2 text-black text-wrap 
                                  pt-2 flex items-center gap-2 hover:-translate-y-1 transition-transform 
                                  duration-300 hover:brightness-90 rounded-md`,
                    "Lecture": `w-full h-auto bg-yellow-300 pl-2 pr-2 text-black text-wrap 
                                  pt-2 flex items-center gap-2 hover:-translate-y-1 transition-transform 
                                  duration-300 hover:brightness-90 rounded-md`
                                            };
const todoBulletsStyle = "w-2 h-2 rounded-full bg-black min-w-2";
const todoItemStyle = "break-words flex-1";
const separatorLineStyle = "w-4/5 outline outline-[1px] outline-gray-300";
const retractButtonStyle = "opacity-30 hover:opacity-70 transition-opacity hover:cursor-pointer hover:bg-gray-300 rounded-md hover:-brightness-70 absolute top-2 right-4";
const expandButtonStyle = "rotate-180 opacity-30 hover:opacity-70 transition-opacity hover:cursor-pointer hover:bg-gray-300 rounded-md hover:-brightness-70 absolute top-2 right-2";

export default function RenderTeacherSideBarRight({ teacher }: sidebarProps) {
  const router = useRouter();
  const [allSchedules, setAllSchedules] = useState<any[]>([]);
  const [todaysSchedule, setTodaysSchedule] = useState<any[]>([]);
  const [noScheduleToday, setNoScheduleToday] = useState(false);
  const [retractRSideBar, setRetractRSideBar] = useState<number>(sidebarStateNumber());
  const [time, setTime] = useState(new Date());


  useEffect(() => {
    const timerId = setInterval(() => {
      setTime(new Date());
    }, 1000);
  }, []);

  useEffect(() => {
    async function fetchSchedule() {
      if (teacher?.teacher_id) {
        const result = await getTeacherTodaySchedule(teacher.teacher_id);
        if (result.status === 200) {
          setAllSchedules(result.data?.todaysSchedule || []);
          setNoScheduleToday(false);
        } else if (result.status === 404) {
          setAllSchedules([]);
          setTodaysSchedule([]);
          setNoScheduleToday(true);
        }
      }
    }
    fetchSchedule();
  }, [teacher]);

  useEffect(() => {
    const currentTime = parseInt(
      `${new Date(time).getHours() < 10 ? `0${new Date(time).getHours()}` : new Date(time).getHours()}${new Date(time).getMinutes() < 10 ? `0${new Date(time).getMinutes()}` : new Date(time).getMinutes()}`
    );


    const filtered = allSchedules.filter(schedule => {
      return schedule.scheduleTimeValue >= currentTime;
    });

    setTodaysSchedule(filtered);
  }, [time, allSchedules]);

  useEffect(() => {
    const savedState = localStorage.getItem('sidebarState');
    saveSideBarState(savedState === 'open' ? true : savedState === 'closed' ? false : true);
  }, []);

  const handleLogout = () => {
    router.push('/');
  };

  const printSchedules = (schedule: any) => {
    const schedT = schedule.time;
    const schedulesP= parseInt(String(periodsOfSchedules[schedulesTime[schedT]]));
    const currentTime = parseInt(`${new Date(time).getHours() < 10 ? `0${new Date(time).getHours()}` : new Date(time).getHours()}${new Date(time).getMinutes() < 10 ? `0${new Date(time).getMinutes()}` : new Date(time).getMinutes()}`);

    if (schedulesP > currentTime) {
      return (
        <div data-label="to-do-container" 
            className={scheduleType[schedule.schedule_type!]}
              key={schedule.teachers_schedule_id}>
          <div data-label="to-do-list-bullets" className={todoBulletsStyle}></div>
          <div data-label="to-do-item" className={todoItemStyle}>
            {
              schedule.classroom_number === null ? (
                <a href="">{`${schedule.course_name} лекц, ${convertRawMilitaryToStandard(String(periodsOfSchedules[schedulesTime[schedT]]))}`} </a>
              ) : (
                <a>{`${schedule.course_name} ${schedule.classroom_number} лаб, ${convertRawMilitaryToStandard(String(periodsOfSchedules[schedulesTime[schedT]]))}`}</a>
              )
            }
          </div>
        </div>
      );
    } else {
      return null;
    }
  };

  return (
    <>
     
      <div className={`relative mr-1 ${retractRSideBar === 0 ? `transition-all size-14 duration-1000` : 'transition-all size-0 duration-1000'}`}>
        <Image src={retractRightIcon}
          alt="Logo"
          data-label="sidebar-header-logo"
          className={expandButtonStyle}
          width={35}
          onClick={() => {setRetractRSideBar(64); saveSideBarState(true);}}
          onMouseEnter={() => ShowAttribution(
                "Next icons created by Arkinasi - Flaticon",
                " https://www.flaticon.com/free-icon/right_2722998?term=right+arrow&page=1&position=13&origin=search&related_id=2722998"
                )}
          onMouseLeave={() => HideAttribution()}
        />
      </div>

      <div id='sdsb' data-label="sibebar" 
          className={`transition-[width] duration-700 ease-in-out bg-white flex flex-col items-center justify-start w-${retractRSideBar} 
            flex-shrink-0 h-[calc(100vh-4rem)] overflow-x-hidden overflow-y-auto no-scrollbar
            ${retractRSideBar === 0 ? 'w-0' : 'w-64' }`}>
        <div className="w-64 flex flex-col items-center justify-start h-full">
          <div data-label="sidebar-header" className="relative w-full h-auto flex-shrink-0 items-center justify-center flex flex-col text-black">
            <Image src={retractRightIcon}
                alt="Logo"
                data-label="sidebar-header-logo"
                className={retractButtonStyle}
                width={35}
                onClick={() => {setRetractRSideBar(0); saveSideBarState(false);}}
                onMouseEnter={() => ShowAttribution(
                      "Next icons created by Arkinasi - Flaticon",
                      " https://www.flaticon.com/free-icon/right_2722998?term=right+arrow&page=1&position=13&origin=search&related_id=2722998"
                      )}
                onMouseLeave={() => HideAttribution()}
            />
            <Image src={StudentSystemLoginScreenLogo}
                alt="Logo"
                data-label="sidebar-header-logo"
            />
            Your University Name
          </div>
          <div className={separatorLineStyle}></div>
          
          <div data-label="sidebar-lists-container" className="h-full pt-4 w-full flex flex-col items-center justify-start overflow-y-auto gap-4 no-scrollbar">
            
            <div data-label="todo-list" className="w-[90%] max-h-120 min-h-60 h-[45%] p-2 rounded-md outline-2 outline-gray-300">
              <div data-label="type-discription" className="h-auto flex-shrink-0 flex flex-row items-center justify-evenly text-black mb-2">
                <Image src={todoListIcon}
                //src/assets/toDoList.png
                //Icon source from 
                //https://www.flaticon.com/free-icon/to-do-list_3208615?related_id=3208615
                //Checklist icons created by Freepik - Flaticon
                alt="LightModeIcon"
                data-label={`sidebar-icon`} className={iconsStyle}
                /> 
                Даалгаврууд
              </div>
          
              <div className="overflow-y-auto h-[calc(100%-4rem)] flex flex-col gap-4 no-scrollbar pt-1">
                <div data-label="to-do-container" className={todoContainerStyle}>
                  <div data-label="to-do-list-bullets" className={todoBulletsStyle}></div>
                  <div data-label="to-do-item" className={todoItemStyle}><a href="">Даалгавар №</a> </div>
                </div>
                <div data-label="to-do-container" className={todoContainerStyle}>
                  <div data-label="to-do-list-bullets" className={todoBulletsStyle}></div>
                  <div data-label="to-do-item" className={todoItemStyle}><a href="">Даалгавар №</a></div>
                </div>
                <div data-label="to-do-container" className={todoContainerStyle}>
                  <div data-label="to-do-list-bullets" className={todoBulletsStyle}></div>
                  <div data-label="to-do-item" className={todoItemStyle}><a href="">Даалгавар №</a></div>
                </div>
                <div data-label="to-do-container" className={todoContainerStyle}>
                  <div data-label="to-do-list-bullets" className={todoBulletsStyle}></div>
                  <div data-label="to-do-item" className={todoItemStyle}><a href="">Даалгавар №</a></div>
                </div>
                <div data-label="to-do-container" className={todoContainerStyle}>
                  <div data-label="to-do-list-bullets" className={todoBulletsStyle}></div>
                  <div data-label="to-do-item" className={todoItemStyle}><a href="">Даалгавар №</a></div>
                </div>
                <div data-label="to-do-container" className={todoContainerStyle}>
                  <div data-label="to-do-list-bullets" className={todoBulletsStyle}></div>
                  <div data-label="to-do-item" className={todoItemStyle}><a href="">Даалгавар №</a></div>
                </div>
                <div data-label="to-do-container" className={todoContainerStyle}>
                  <div data-label="to-do-list-bullets" className={todoBulletsStyle}></div>
                  <div data-label="to-do-item" className={todoItemStyle}><a href="">Даалгавар №</a></div>
                </div>
                <div data-label="to-do-container" className={todoContainerStyle}>
                  <div data-label="to-do-list-bullets" className={todoBulletsStyle}></div>
                  <div data-label="to-do-item" className={todoItemStyle}><a href="">Даалгавар №</a></div>
                </div>
                <div data-label="to-do-container" className={todoContainerStyle}>
                  <div data-label="to-do-list-bullets" className={todoBulletsStyle}></div>
                  <div data-label="to-do-item" className={todoItemStyle}><a href="">Даалгавар №</a></div>
                </div>
                <div data-label="to-do-container" className={todoContainerStyle}>
                  <div data-label="to-do-list-bullets" className={todoBulletsStyle}></div>
                  <div data-label="to-do-item" className={todoItemStyle}><a href="">Даалгавар №</a></div>
                </div>
                <div data-label="to-do-container" className={todoContainerStyle}>
                  <div data-label="to-do-list-bullets" className={todoBulletsStyle}></div>
                  <div data-label="to-do-item" className={todoItemStyle}><a href="">Даалгавар №</a></div>
                </div>
              </div>
            </div>
            
            <div data-label="todays-schedule-list" className="w-[90%] h-[45%] max-h-120 min-h-60 p-2 rounded-md outline-2 outline-gray-300">
              <div data-label="type-discription" className="h-auto flex-shrink-0 flex flex-row items-center justify-evenly text-black mb-2">
                <Image src={classroomIcon} 
                //src/assets/toDoList.png
                //Icon source from 
                //https://www.flaticon.com/free-icon/to-do-list_3208615?related_id=3208615
                //Checklist icons created by Freepik - Flaticon
                alt="LightModeIcon"
                data-label={`sidebar-icon`} className={iconsStyle}
                /> 
                Хуваарь
              </div>

              <div className="overflow-y-auto h-[calc(100%-4rem)] flex flex-col gap-4 no-scrollbar pb-4 pt-1">
                { noScheduleToday ?  
                  (              
                    <div data-label="to-do-container" className={todoContainerStyle}>
                      <div data-label="to-do-list-bullets"className={todoBulletsStyle}></div>
                      <div data-label="to-do-item" className={todoItemStyle}>Багшид өнөөдрийн хуваарь байхгүй байна</div>
                    </div>
                  ) : (
                    <>
                      {
                        allSchedules.length > 0 ? (
                          allSchedules.map((schedule) => 
                              printSchedules(schedule)
                            )
                        ) : null
                      }
                    </>
                  ) 
                }
              </div>
            </div>

            <div data-label="settings-and-logout" className="w-full h-auto items-center justify-center text-black flex flex-row gap-2 mb-2 mt-2">
            <div className="w-1/3 items-center justify-center flex flex-col gap-2 rounded-lg hover:cursor-pointer hover:bg-gray-300 p-2">
              <button onMouseEnter={() => ShowAttribution(
                      "Settings icons created by srip - Flaticon",
                      "https://www.flaticon.com/free-icon/settings_900797?term=settings&page=1&position=11&origin=search&related_id=900797"
                      )}    
                      onMouseLeave={() => HideAttribution()}
                      onClick={() => router.push('/messages',)} 
                      data-label={`sidebar-link`}>
                <Image src={settingsIcon}
                //Icon source from 
                //https://www.flaticon.com/free-icon/settings_900797?term=settings&page=1&position=11&origin=search&related_id=900797
                //Settings icons created by srip - Flaticon
                alt="Settings"
                data-label={`sidebar-list-icon`} className={iconsStyleSL}
                /> 
              </button>
              <span className="hover:cursor-pointer hover:bg-gray-300">Тохиргоо</span>
            </div>
            
            <div className="w-1/3 items-center justify-center flex flex-col gap-2 rounded-lg hover:cursor-pointer hover:bg-gray-300 p-2">
              <button onMouseEnter={() => ShowAttribution(
                      "Logout icons created by Pixel perfect - Flaticon",
                      " https://www.flaticon.com/free-icon/logout_1828427?term=log+out&page=1&position=5&origin=search&related_id=1828427"
                      )}
                      onMouseLeave={() => HideAttribution()}
                      onClick={()=>{handleLogout()}} 
                      data-label={`sidebar-link`}>
                <Image src={logoutIcon}
                //Icon source from 
                //https://www.flaticon.com/free-icon/logout_1828427?term=log+out&page=1&position=5&origin=search&related_id=1828427
                //Logout icons created by Pixel perfect - Flaticon
                alt="IntoUniversity"
                data-label={`sidebar-list-icon`} className={iconsStyleSL}
                /> 
              </button>
              <span className="hover:cursor-pointer hover:bg-gray-300">Гарах</span>  
            </div>
        
            </div>

          </div>
        </div>
        
      </div>
    </>
  );
}
