'use client';
import { userDetails, uRTranslate, iATranslate, yCTranslate, sCTranslate, mSTranslate, gTranslate, mTranslate } from '@/src/types/userdetails';
import { fieldEmptyOrNull } from '@/src/lib/utils';
import { useEffect, useRef, useState } from 'react';
import Image from "next/image";
import { overflowIndicator } from '@/src/lib/utils';
import { HideAttribution, ShowAttribution } from '../renderAttribution';
import { HandleProfileUpload } from '@/src/actions/fileupload';
import { GetFileBase64 } from '@/src/actions/filerecieve';
import { getUserData } from '@/src/actions/students';

//Icons
import updownarrows from '@/src/public/updownarrows.png';
import settingsIcon from '@/src/public/settings.png';
import saveIcon from '@/src/public/save.png';
import uploadIcon from '@/src/public/upload.png';

const separatorLineStyle = "w-[85%] outline outline-[1px] outline-gray-300 align-center mx-auto";
const profileCardStyle = "w-full bg-white p-4 grid grid-cols-[repeat(auto-fit,minmax(15vw,1fr))] content-start gap-6 items-start justify-start text-black";

export default function ProfileCardComponent({ user_id }: { user_id: string }) {
  const channel = new BroadcastChannel('pfp_sync');
  const { elementRef, isOverflowing } = overflowIndicator();
  const [userDetails, setUserDetails] = useState<userDetails | null>(null);
  const [editProfilePic, setEditProfilePic] = useState<boolean>(false);
  const [message, setMessage] = useState<any>(false);
  const [showMessage, setShowMessage] = useState<boolean>(false);
  const [isVisible, setIsVisible] = useState(false);
  const [imgData, setImgData] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
     try {
       const result = await getUserData(String(user_id));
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
      } catch (e) {
        console.log(e);
      }
    };
    fetchData();
    
  }, [isVisible]);

  useEffect(() => {
    async function fetchData() {
      if (!userDetails?.student?.photo) return;
      try {
        const base64 = await GetFileBase64(userDetails.student.photo);
        setImgData(base64);
      } catch (error) {
        console.error("S3 Fetch Failed:", error);
      }; 
    };
    setShowMessage(false);
    setIsLoading(false);
    fetchData();
  }, [userDetails?.student?.photo]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, [showMessage]);

  const onFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('file', file);
    formData.append('studId', String(userDetails?.student?.student_id));

    const uploadResult = await HandleProfileUpload(formData);
    if (uploadResult?.status === 200) {
      channel.postMessage(true);
      setMessage(uploadResult?.message);
      setIsVisible(true);
      setEditProfilePic(false);
      setIsLoading(true);
      setShowMessage(true);
    }
  };

  const ProfileCard = (label: string, value: string ) => (
    <div data-label='profile-card' className="p-2 flex flex-col items-center justify-center">
      <h3 data-label='profile-card-label' className="break-normal text-center w-full overflow-hidden text-gray-400">{label}</h3>
      <p data-label='profile-card-value' className="wrap-break-word text-center w-full overflow-hidden">{value}</p>
    </div>
  );

  return (
    <div data-label="profile-container" className="w-auto h-[calc(100vh-10rem)] grid-cols-7 rounded-md outline-2 outline-gray-300 m-10 items-start justify-start flex flex-col overflow-y-auto no-scrollbar">
        <div className={`w-full relative transition-all duration-500 ease-in-out 
                    ${isVisible ? 'w-auto opacity-100 translate-y-0' : 
                      'opacity-0 -translate-y-4 pointer-events-none'}`}>
          <div className="w-auto m-2 p-4 absolute z-50 shadow-xl bg-green-300 border
                        border-green-400 rounded-xl text-green-900 font-medium pointer-events-none">
            {message}
          </div>
        </div>
        <div className="w-full h-full bg-white p-4 flex flex-col overflow-y-auto no-scrollbar">
          <div data-label="profile-card-section" className="w-full p-4 gap-2 flex flex-row bg-white align-start justify-evenly">
            <div className="w-auto flex flex-col items-center justify-center">
              <button className="w-full rounded-md flex flex-col items-end justify-center h-10 hover:cursor-pointer">
                <div className="flex flex-row justify-between w-full">
                  <Image
                    onClick={() => {setEditProfilePic(!editProfilePic); setIsVisible(false)}}
                    onMouseEnter={() => ShowAttribution(
                      'Settings icon created by Freepik - Flaticon',
                      'https://www.flaticon.com/free-icon/settings_3521373?term=settings&page=1&position=1&origin=search&related_id=3521373'
                    )}
                    onMouseLeave={() => HideAttribution()}
                    src={editProfilePic ? saveIcon : settingsIcon } alt="Edit/Save" className="rounded-md opacity-30 hover:opacity-100 hover:bg-gray-300 p-1 w-10 h-10"
                  />
                  {editProfilePic && (
                    <div onClick={() => {setEditProfilePic(false); setIsVisible(false)}}
                            className="hover:cursor-pointer p-1 rounded-md hover:bg-gray-300">cancel</div>
                  )}
                </div>
              </button>
              <div className="w-50 h-34 justify-center flex flex-col items-center">
                {isLoading ? (
                  <div className="w-34 h-34 rounded-full bg-gray-200 animate-pulse"/>
                )  : editProfilePic ? (
                  <div>
                    <Image src={uploadIcon} alt="Profile Picture" 
                    onClick={() => {fileInputRef.current?.click()}}
                    className={`${editProfilePic ? 'rounded-md w-12 h-12 min-w-12 opacity-30 hover:opacity-100 hover:cursor-pointer' : 'rounded-full w-34 h-34 min-w-34'}`}/>
                  </div>
                ) : imgData ? (
                  <img src={imgData || ""} alt="Profile Picture" 
                    onClick={() => {fileInputRef.current?.click()}}
                    className={`${editProfilePic ? 'rounded-md w-12 h-12 min-w-12 opacity-30 hover:opacity-100 hover:cursor-pointer' : 'rounded-full w-34 h-34 min-w-34'}`}/>
                ) : (
                  <div className="w-34 h-34 rounded-full bg-gray-200 animate-pulse"/>
                )
                }
                {editProfilePic && (
                  <input type="file" 
                      ref={fileInputRef}
                      onChange={onFileChange}
                      className="hidden"
                      accept="image/*"/>
                )}
              </div>
            </div>
            <div className="w-full bg-white grid grid-cols-[repeat(auto-fit,minmax(10vw,1fr))] content-start gap-6 items-start justify-start text-black">
              {ProfileCard("Овог нэр:", `${userDetails?.user.fname} ${userDetails?.user.lname}`)}
              {ProfileCard("Хэрэглэгч нь:", `${uRTranslate[String(userDetails?.user.user_role)]}`)}
              {ProfileCard("Оюутны код:", `${userDetails?.student.student_email}`)}
              {ProfileCard("Төлөв:", `${iATranslate[String(userDetails?.student.is_active)]}`)}
              {ProfileCard("Төрөл:", `${userDetails?.major?.academic_degree}`)}
            </div>
          </div>
          <div className="w-full bg-white p-4 grid grid-cols-[repeat(auto-fit,minmax(15vw,1fr))] content-start gap-6 items-start justify-start text-black">
            {ProfileCard("Салбар сургууль:", `${userDetails?.departmentsofeducation?.ed_department_name}`)}
            {ProfileCard("Тэнхим:", `${userDetails?.departmentsofeducation?.ed_department_name}`)}
            {ProfileCard("Хөтөлбөр:", `${userDetails?.major?.major_name}`)}
            {ProfileCard("Курс:", `${yCTranslate[String(userDetails?.student.year_classification)]}`)}
            {ProfileCard("Семестер:", `${sCTranslate[String(userDetails?.student.semester_specification)]}`)}
            {ProfileCard("Оюутны код:", `${userDetails?.student?.student_code}`)}
          </div>
          <div className={separatorLineStyle}></div>
          <div ref={elementRef} data-label="overflow-arrows" className="relative w-full overflow-y-auto no-scrollbar">
            {isOverflowing && 
              <Image onMouseEnter={() => ShowAttribution(
              'Sort icons created by Dave Gandy - Flaticon',
              ' https://www.flaticon.com/free-icon/sort-arrows-couple-pointing-up-and-down_25756?term=up+and+down&page=1&position=10&origin=search&related_id=25756'
              )}
              onMouseLeave={() => HideAttribution()}
              src={updownarrows} alt="assignment" className="absolute left-0 bottom-10 w-10 opacity-20" />
            }
            <div data-label="profile-card-section" className={profileCardStyle}>
              {ProfileCard("Төрсөн өдөр:", `${new Date(String(userDetails?.user.birthday)).toLocaleDateString('en-CA')}`)}
              {ProfileCard("Хүйс:", `${gTranslate[String(userDetails?.user.gender)]}`)}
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
              {ProfileCard("Цэрэг:", `${mSTranslate[String(userDetails?.user.military_service)]}`)}
              {ProfileCard("Гэрлэлтийн байдал:", `${fieldEmptyOrNull(mTranslate[String(userDetails?.user.married)])}`)}
          </div>
        </div>    
      </div>
    </div>
  );
};