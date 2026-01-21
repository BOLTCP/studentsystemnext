'use client';
import Image from 'next/image';
import { useEffect, useState, useRef } from 'react';
import { useParams } from 'next/navigation';
import { getUserData } from '@/src/actions/students';
import { userDetails, uRTranslate, iATranslate, yCTranslate, sCTranslate, mSTranslate, gTranslate, mTranslate } from '@/src/types/userdetails';
import { fieldEmptyOrNull } from '@/src/lib/utils';
import { saveSideBarState, getSideBarState } from '@/src/lib/utils';
import { overflowIndicator } from '@/src/lib/utils';
import RenderRightSideBar from '../../../../../component/RenderSideBarRight';
import RenderSideBar from '../../../../../component/RenderSideBar';

//Icons 
import userIcon from '../../../../public/user.png';
import updownarrows from '../../../../public/updownarrows.png';
import { HideAttribution, ShowAttribution } from '@/component/renderAttribution';

const separatorLineStyle = "w-[85%] outline outline-[1px] outline-gray-300 align-center mx-auto";
const profileCardStyle = "w-full bg-white p-4 grid grid-cols-[repeat(auto-fit,minmax(15vw,1fr))] content-start gap-6 items-start justify-start text-black";

export default function ProfileScreen() {
  const params = useParams();
  const userId = params.user_id as string;
  const [userDetails, setUserDetails] = useState<userDetails>(null!);
  const { elementRef: ref1, isOverflowing: overflowing1 } = overflowIndicator();
  const { elementRef: ref2, isOverflowing: overflowing2 } = overflowIndicator();
  

  useEffect(() => {
    async function fetchData() {
      const result = await getUserData(userId);
      if (result.status === 200) {
        setUserDetails({
          user: result.data?.user,
          userpreferences: result.data?.preferences,
          student: result.data?.student,
          studentsschedule: result.data?.studSchedules,
          major: JSON.parse(result.data?.major),
          department: result.data?.department,
          departmentsofeducation: result.data?.edDepartment,
          course: result.data?.studCourses,
        });
      };
    };
    fetchData();
  }, []);


  const ProfileCard = (label: string, value: string ) => (
    <div data-label='profile-card' className="p-2 flex flex-col items-center justify-center">
        <h3 data-label='profile-card-label' className="break-normal text-center w-full overflow-hidden text-gray-400">{label}</h3>
        <p data-label='profile-card-value' className="break-normal text-center w-full overflow-hidden">{value}</p>
    </div>
  );

  return (
    <div data-label="profile-container-layout" className="h-full w-full bg-[#E3F2FD] flex flex-col">
      <nav data-label="dashboard-nav" className="text-white text-3xl items-center justify-center h-16 bg-[#1e88e5] flex outline-1 outline-gray-300">
        <h1 data-label="nav-title" className="text-2xl font-bold">{userDetails?.user.fname} - хувийн мэдээлэл</h1>
      </nav>

        <div className="w-auto h-[calc(100vh-4rem)] flex flex-row text-black">
          {userDetails && <RenderSideBar userDetails = {userDetails!} />}
            <div ref={ref2} className="relative w-full h-[calc(100vh-4rem)] grid grid-cols-[repeat(auto-fit,minmax(34rem,1fr))] overflow-y-auto no-scrollbar">
             
              {overflowing2 && 
                <Image onMouseEnter={() => ShowAttribution(
                  'Sort icons created by Dave Gandy - Flaticon',
                  ' https://www.flaticon.com/free-icon/sort-arrows-couple-pointing-up-and-down_25756?term=up+and+down&page=1&position=10&origin=search&related_id=25756'
                  )}
                  onMouseLeave={() => HideAttribution()}
                  src={updownarrows} alt="assignment" className="absolute right-2 bottom-2 w-10 opacity-20" />
              }

              <div data-label="profile-container" className="w-auto h-[calc(100vh-10rem)] grid-cols-7 rounded-md outline-2 outline-gray-300 m-10 items-start justify-start flex flex-col overflow-y-auto no-scrollbar">
                <div className="w-full h-full bg-white p-4 flex flex-col overflow-y-auto no-scrollbar">
                  <div data-label="profile-card-section" className="w-full p-4 gap-4 flex flex-row bg-white align-center justify-center">
                    <div className="w-40 flex flex-col items-center justify-center">
                      <Image src={userIcon} alt="Profile Picture" className="rounded-full w-34 h-34 mx-auto"/>
                    </div>
                    <div className="w-full bg-white grid grid-cols-[repeat(auto-fit,minmax(10vw,1fr))] content-start gap-6 items-start justify-start text-black">
                      {ProfileCard("Овог нэр:", `${userDetails?.user.fname} ${userDetails?.user.lname}`)}
                      {ProfileCard("Хэрэглэгч нь:", `${uRTranslate[userDetails?.user.user_role]}`)}
                      {ProfileCard("Оюутны код:", `${userDetails?.student?.student_email}`)}
                      {ProfileCard("Төлөв:", `${iATranslate[userDetails?.student?.is_active]}`)}
                    </div>
                  </div>
                  <div className="w-full bg-white p-4 grid grid-cols-[repeat(auto-fit,minmax(15vw,1fr))] content-start gap-6 items-start justify-start text-black">
                    {ProfileCard("Салбар сургууль:", `${userDetails?.departmentsofeducation?.ed_department_name}`)}
                    {ProfileCard("Тэнхим:", `${userDetails?.departmentsofeducation?.ed_department_name}`)}
                    {ProfileCard("Салбар сургууль:", `${userDetails?.major?.major_name}`)}
                    {ProfileCard("Курс:", `${yCTranslate[userDetails?.student?.year_classification]}`)}
                    {ProfileCard("Семестер:", `${sCTranslate[userDetails?.student?.semester_specification]}`)}
                    {ProfileCard("Оюутны код:", `${userDetails?.student?.student_code}`)}
                  </div>
                  <div className={separatorLineStyle}></div>
                  <div ref={ref1} data-label="overflow-arrows" className="relative w-full overflow-y-auto no-scrollbar">
                    {overflowing1 && 
                      <Image onMouseEnter={() => ShowAttribution(
                        'Sort icons created by Dave Gandy - Flaticon',
                        ' https://www.flaticon.com/free-icon/sort-arrows-couple-pointing-up-and-down_25756?term=up+and+down&page=1&position=10&origin=search&related_id=25756'
                        )}
                        onMouseLeave={() => HideAttribution()}
                        src={updownarrows} alt="assignment" className="absolute left-0 bottom-10 w-10 opacity-20" />
                    }
                    <div data-label="profile-card-section" className={profileCardStyle}>
                      {ProfileCard("Төрсөн өдөр:", `${new Date(userDetails?.user.birthday).toLocaleDateString('en-CA')}`)}
                      {ProfileCard("Хүйс:", `${gTranslate[userDetails?.user.gender]}`)}
                      {ProfileCard("Цусны төрөл:", `${userDetails?.user.blood_type}`)}
                      {ProfileCard("Регистрийн дугаар:", `${userDetails?.user.registry_number}`)}
                      {ProfileCard("Гарал угсаа:", `${userDetails?.user.ethnicity}`)}
                      {ProfileCard("Ургийн овог:", `${userDetails?.user.family_tree_name}`)}
                    </div>
                    <div className={separatorLineStyle}></div>
                    <div data-label="profile-card-section" className={profileCardStyle}>
                      {ProfileCard("И-мэйл:", `${userDetails?.user.email}`)}
                      {ProfileCard("Утасны дугаар:", `${userDetails?.user.phone_number}`)}
                      {ProfileCard("Гэрийн утас:", `${userDetails?.user.home_phone_number}`)}
                      {ProfileCard("Яаралтай үед холбоо барих дугаар:", `${userDetails?.user.phone_number_emergency}`)}
                    </div>
                    <div className={separatorLineStyle}></div>
                    <div data-label="profile-card-section" className={profileCardStyle}>
                      {ProfileCard("Улс:", `${userDetails?.user.country}`)}
                      {ProfileCard("Аймаг / Хот:", `${userDetails?.user.state_city_living}`)}
                      {ProfileCard("Сум / Дүүрэг:", `${userDetails?.user.town_district_living}`)}
                      {ProfileCard("Шуудангийн хаяг:", `${userDetails?.user.postal_address}`)}
                      {ProfileCard("Одоо оршин суугаа хаяг:", `${userDetails?.user.valid_address_living}`)}
                    </div>
                    <div className={separatorLineStyle}></div>
                    <div data-label="profile-card-section" className={profileCardStyle}>
                      {ProfileCard("Эрдмийн зэрэг:", `${fieldEmptyOrNull(userDetails?.user.current_academic_degree)}`)}
                      {ProfileCard("Боловсролын түвшин:", `${userDetails?.user.education}`)}
                      {ProfileCard("Мэргэжлийн үнэмлэх:", `${fieldEmptyOrNull(userDetails?.user.profession_certification)}`)}
                    </div>
                    <div className={separatorLineStyle}></div>
                    <div data-label="profile-card-section" className={profileCardStyle}>
                      {ProfileCard("Үнэмлэх:", `${fieldEmptyOrNull(userDetails?.user?.passport)}`)}
                      {ProfileCard("Жолооны үнэмлэх:", `${fieldEmptyOrNull(userDetails?.user.drivers_certificate)}`)}
                      {ProfileCard("Цэрэг:", `${mSTranslate[userDetails?.user.military_service]}`)}
                      {ProfileCard("Гэрлэлтийн байдал:", `${fieldEmptyOrNull(mTranslate[userDetails?.user.married])}`)}
                    </div>
                  </div>    
                </div>
              </div>

              <div data-label="profile-container" className="w-auto h-[calc(100vh-10rem)] grid-cols-7 rounded-md outline-2 outline-gray-300 m-10 items-start justify-start flex flex-col overflow-y-auto no-scrollbar">
                <div className="w-full h-full bg-white p-4 flex flex-col overflow-y-auto no-scrollbar">
                  <div data-label="profile-card-section" className="w-full p-4 gap-4 flex flex-row bg-white align-center justify-center">
                    <div className="w-40 flex flex-col items-center justify-center">
                      <Image src={userIcon} alt="Profile Picture" className="rounded-full w-34 h-34 mx-auto"/>
                    </div>
                    <div className="w-full bg-white grid grid-cols-[repeat(auto-fit,minmax(10vw,1fr))] content-start gap-6 items-start justify-start text-black">
                      {ProfileCard("Овог нэр:", `${userDetails?.user.fname} ${userDetails?.user.lname}`)}
                      {ProfileCard("Хэрэглэгч нь:", `${uRTranslate[userDetails?.user.user_role]}`)}
                      {ProfileCard("Оюутны код:", `${userDetails?.student?.student_email}`)}
                      {ProfileCard("Төлөв:", `${iATranslate[userDetails?.student?.is_active]}`)}
                    </div>
                  </div>
                  <div className="w-full bg-white p-4 grid grid-cols-[repeat(auto-fit,minmax(15vw,1fr))] content-start gap-6 items-start justify-start text-black">
                    {ProfileCard("Салбар сургууль:", `${userDetails?.departmentsofeducation?.ed_department_name}`)}
                    {ProfileCard("Тэнхим:", `${userDetails?.departmentsofeducation?.ed_department_name}`)}
                    {ProfileCard("Салбар сургууль:", `${userDetails?.major?.major_name}`)}
                    {ProfileCard("Курс:", `${yCTranslate[userDetails?.student?.year_classification]}`)}
                    {ProfileCard("Семестер:", `${sCTranslate[userDetails?.student?.semester_specification]}`)}
                    {ProfileCard("Оюутны код:", `${userDetails?.student?.student_code}`)}
                  </div>
                  <div className={separatorLineStyle}></div>
                  <div ref={ref1} data-label="overflow-arrows" className="relative w-full overflow-y-auto no-scrollbar">
                    {overflowing1 && 
                      <Image onMouseEnter={() => ShowAttribution(
                        'Sort icons created by Dave Gandy - Flaticon',
                        ' https://www.flaticon.com/free-icon/sort-arrows-couple-pointing-up-and-down_25756?term=up+and+down&page=1&position=10&origin=search&related_id=25756'
                        )}
                        onMouseLeave={() => HideAttribution()}
                        src={updownarrows} alt="assignment" className="absolute left-0 bottom-10 w-10 opacity-20" />
                    }
                    <div data-label="profile-card-section" className={profileCardStyle}>
                      {ProfileCard("Төрсөн өдөр:", `${new Date(userDetails?.user.birthday).toLocaleDateString('en-CA')}`)}
                      {ProfileCard("Хүйс:", `${gTranslate[userDetails?.user.gender]}`)}
                      {ProfileCard("Цусны төрөл:", `${userDetails?.user.blood_type}`)}
                      {ProfileCard("Регистрийн дугаар:", `${userDetails?.user.registry_number}`)}
                      {ProfileCard("Гарал угсаа:", `${userDetails?.user.ethnicity}`)}
                      {ProfileCard("Ургийн овог:", `${userDetails?.user.family_tree_name}`)}
                    </div>
                    <div className={separatorLineStyle}></div>
                    <div data-label="profile-card-section" className={profileCardStyle}>
                      {ProfileCard("И-мэйл:", `${userDetails?.user.email}`)}
                      {ProfileCard("Утасны дугаар:", `${userDetails?.user.phone_number}`)}
                      {ProfileCard("Гэрийн утас:", `${userDetails?.user.home_phone_number}`)}
                      {ProfileCard("Яаралтай үед холбоо барих дугаар:", `${userDetails?.user.phone_number_emergency}`)}
                    </div>
                    <div className={separatorLineStyle}></div>
                    <div data-label="profile-card-section" className={profileCardStyle}>
                      {ProfileCard("Улс:", `${userDetails?.user.country}`)}
                      {ProfileCard("Аймаг / Хот:", `${userDetails?.user.state_city_living}`)}
                      {ProfileCard("Сум / Дүүрэг:", `${userDetails?.user.town_district_living}`)}
                      {ProfileCard("Шуудангийн хаяг:", `${userDetails?.user.postal_address}`)}
                      {ProfileCard("Одоо оршин суугаа хаяг:", `${userDetails?.user.valid_address_living}`)}
                    </div>
                    <div className={separatorLineStyle}></div>
                    <div data-label="profile-card-section" className={profileCardStyle}>
                      {ProfileCard("Эрдмийн зэрэг:", `${fieldEmptyOrNull(userDetails?.user.current_academic_degree)}`)}
                      {ProfileCard("Боловсролын түвшин:", `${userDetails?.user.education}`)}
                      {ProfileCard("Мэргэжлийн үнэмлэх:", `${fieldEmptyOrNull(userDetails?.user.profession_certification)}`)}
                    </div>
                    <div className={separatorLineStyle}></div>
                    <div data-label="profile-card-section" className={profileCardStyle}>
                      {ProfileCard("Үнэмлэх:", `${fieldEmptyOrNull(userDetails?.user?.passport)}`)}
                      {ProfileCard("Жолооны үнэмлэх:", `${fieldEmptyOrNull(userDetails?.user.drivers_certificate)}`)}
                      {ProfileCard("Цэрэг:", `${mSTranslate[userDetails?.user.military_service]}`)}
                      {ProfileCard("Гэрлэлтийн байдал:", `${fieldEmptyOrNull(mTranslate[userDetails?.user.married])}`)}
                    </div>
                  </div>    
                </div>
              </div>

            </div>
          {userDetails && <RenderRightSideBar student = {userDetails!.student} />}
        </div>

    </div>
  );
};
    