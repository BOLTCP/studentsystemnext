'use client';
import { userDetails, uRTranslate, iATranslate, gTranslate, mTranslate } from '@/src/types/userdetails';
import { fieldEmptyOrNull } from '@/src/lib/utils';
import { useEffect, useRef, useState } from 'react';
import Image from "next/image";
import { overflowIndicator } from '@/src/lib/utils';
import { HideAttribution, ShowAttribution } from '../renderAttribution';
import { HandleTeacherProfileUpload } from '@/src/actions/fileupload';
import { GetFileBase64 } from '@/src/actions/filerecieve';
import { getUserData } from '@/src/actions/teachers';

//Icons
import updownarrows from '@/src/public/updownarrows.png';
import settingsIcon from '@/src/public/settings.png';
import saveIcon from '@/src/public/save.png';
import uploadIcon from '@/src/public/upload.png';

const separatorLineStyle = "w-[95%] outline outline-[1px] outline-gray-300 align-center mx-auto my-2";
const profileCardStyle = "w-full bg-white p-2 grid grid-cols-[repeat(auto-fit,minmax(12vw,1fr))] content-start gap-2 items-start justify-start text-black";

export default function TeacherProfileCardComponent({ user_id }: { user_id: string }) {
  const channel = new BroadcastChannel('pfp_sync');
  const { elementRef, isOverflowing } = overflowIndicator();
  const [userDetails, setUserDetails] = useState<userDetails | null>(null);
  const [editProfilePic, setEditProfilePic] = useState<boolean>(false);
  const [editProfile, setEditProfile] = useState<boolean>(false);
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
            teacher: result.data?.teacher,
            department: result.data?.department,
            departmentsofeducation: result.data?.edDepartment,
            course: result.data?.teachCourses,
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
      if (!userDetails?.user?.profile_picture) return;
      try {
        const base64 = await GetFileBase64(userDetails.user.profile_picture);
        setImgData(base64);
      } catch (error) {
        console.error("S3 Fetch Failed:", error);
      }; 
    };
    setShowMessage(false);
    setIsLoading(false);
    fetchData();
  }, [userDetails?.user?.profile_picture]);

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
    formData.append('userId', String(userDetails?.user?.user_id));

    const uploadResult = await HandleTeacherProfileUpload(formData);
    if (uploadResult?.status === 200) {
      channel.postMessage(true);
      setMessage(uploadResult?.message);
      setIsVisible(true);
      setEditProfilePic(false);
      setIsLoading(true);
      setShowMessage(true);
    }
  };

  const handleSaveProfile = async () => {
    // TODO: Implement profile update server action
    setMessage('Профайл амжилттай хадгаллаа');
    setIsVisible(true);
    setEditProfile(false);
    setTimeout(() => setIsVisible(false), 2000);
  };

  const ProfileCard = (label: string, value: string, editable: boolean = false, onSave?: (newValue: string) => void) => (
    <div data-label='profile-card' className="p-1 flex flex-col items-center justify-center">
      <h3 data-label='profile-card-label' className="text-xs text-center w-full overflow-hidden text-gray-400">{label}</h3>
      {editable ? (
        <input
          data-label='profile-card-value'
          type="text"
          defaultValue={value}
          onBlur={(e) => onSave?.(e.target.value)}
          className="text-sm text-center w-full overflow-hidden border border-gray-300 rounded p-1 focus:outline-none focus:border-blue-500"
        />
      ) : (
        <p data-label='profile-card-value' className="text-sm text-center w-full overflow-hidden">{value}</p>
      )}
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
        <div className="w-full h-full bg-white p-2 flex flex-col overflow-y-auto no-scrollbar">
          <div data-label="profile-card-section" className="w-full p-2 gap-2 flex flex-row bg-white align-start justify-between">
            <div className="w-auto flex flex-col items-center justify-center">
              <button className="w-full rounded-md flex flex-col items-end justify-center h-8 hover:cursor-pointer">
                <div className="flex flex-row justify-between w-full gap-2">
                  <Image
                    onClick={() => {setEditProfilePic(!editProfilePic); setIsVisible(false)}}
                    onMouseEnter={() => ShowAttribution(
                      'Settings icon created by Freepik - Flaticon',
                      'https://www.flaticon.com/free-icon/settings_3521373?term=settings&page=1&position=1&origin=search&related_id=3521373'
                    )}
                    onMouseLeave={() => HideAttribution()}
                    src={editProfilePic ? saveIcon : settingsIcon } alt="Edit/Save" className="rounded-md opacity-30 hover:opacity-100 hover:bg-gray-300 p-1 w-8 h-8"
                  />
                  <Image
                    onClick={() => {setEditProfile(!editProfile); setIsVisible(false); if (editProfile) handleSaveProfile();}}
                    onMouseEnter={() => ShowAttribution(
                      'Settings icon created by Freepik - Flaticon',
                      'https://www.flaticon.com/free-icon/settings_3521373?term=settings&page=1&position=1&origin=search&related_id=3521373'
                    )}
                    onMouseLeave={() => HideAttribution()}
                    src={editProfile ? saveIcon : settingsIcon } alt="Edit Profile" className="rounded-md opacity-30 hover:opacity-100 hover:bg-gray-300 p-1 w-8 h-8"
                  />
                  {(editProfilePic || editProfile) && (
                    <div onClick={() => {setEditProfilePic(false); setEditProfile(false); setIsVisible(false)}}
                            className="hover:cursor-pointer p-1 rounded-md hover:bg-gray-300 text-xs">cancel</div>
                  )}
                </div>
              </button>
              <div className="w-32 h-32 justify-center flex flex-col items-center">
                {isLoading ? (
                  <div className="w-32 h-32 rounded-full bg-gray-200 animate-pulse"/>
                )  : editProfilePic ? (
                  <div>
                    <Image src={uploadIcon} alt="Profile Picture" 
                    onClick={() => {fileInputRef.current?.click()}}
                    className="rounded-md w-12 h-12 min-w-12 opacity-30 hover:opacity-100 hover:cursor-pointer"/>
                  </div>
                ) : imgData ? (
                  <img src={imgData || ""} alt="Profile Picture" 
                    className="rounded-full w-32 h-32 min-w-32"/>
                ) : (
                  <div className="w-32 h-32 rounded-full bg-gray-200 animate-pulse"/>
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
            <div className="w-full bg-white grid grid-cols-[repeat(auto-fit,minmax(8vw,1fr))] content-start gap-2 items-start justify-start text-black">
              {ProfileCard("Овог нэр:", `${userDetails?.user.fname} ${userDetails?.user.lname}`, editProfile)}
              {ProfileCard("Хэрэглэгч нь:", `${uRTranslate[String(userDetails?.user.user_role)]}`, false)}
              {ProfileCard("Багшийн код:", `${userDetails?.teacher?.teacher_email || ''}`, editProfile)}
              {ProfileCard("Төлөв:", `${iATranslate[String(userDetails?.teacher?.is_active)]}`, false)}
              {ProfileCard("Мэргэжил:", `${userDetails?.teacher?.profession || ''}`, editProfile)}
            </div>
          </div>
          <div className="w-full bg-white p-2 grid grid-cols-[repeat(auto-fit,minmax(10vw,1fr))] content-start gap-2 items-start justify-start text-black">
            {ProfileCard("Салбар сургууль:", `${userDetails?.departmentsofeducation?.ed_department_name}`, false)}
            {ProfileCard("Тэнхим:", `${userDetails?.department?.department_name}`, false)}
            {ProfileCard("Албан тушаал:", `${fieldEmptyOrNull(userDetails?.teacher?.job_title)}`, editProfile)}
            {ProfileCard("Эрдмийн зэрэг:", `${userDetails?.teacher?.academic_degree || ''}`, editProfile)}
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
              {ProfileCard("Төрсөн өдөр:", `${new Date(String(userDetails?.user.birthday)).toLocaleDateString('en-CA')}`, editProfile)}
              {ProfileCard("Хүйс:", `${gTranslate[String(userDetails?.user.gender)]}`, false)}
              {ProfileCard("Цусны төрөл:", `${userDetails?.user.blood_type}`, editProfile)}
              {ProfileCard("Регистрийн дугаар:", `${userDetails?.user.registry_number}`, editProfile)}
              {ProfileCard("Гарал угсаа:", `${userDetails?.user.ethnicity}`, editProfile)}
              {ProfileCard("Ургийн овог:", `${userDetails?.user.family_tree_name}`, editProfile)}
            </div>
            <div className={separatorLineStyle}></div>
            <div data-label="profile-card-section" className={profileCardStyle}>
              {ProfileCard("И-мэйл:", `${userDetails?.user.email}`, editProfile)}
              {ProfileCard("Утасны дугаар:", `${userDetails?.user.phone_number}`, editProfile)}
              {ProfileCard("Гэрийн утас:", `${userDetails?.user.home_phone_number}`, editProfile)}
              {ProfileCard("Яаралтай үед холбоо барих дугаар:", `${userDetails?.user.phone_number_emergency}`, editProfile)}
            </div>
            <div className={separatorLineStyle}></div>
            <div data-label="profile-card-section" className={profileCardStyle}>
              {ProfileCard("Улс:", `${userDetails?.user.country}`, editProfile)}
              {ProfileCard("Аймаг / Хот:", `${userDetails?.user.state_city_living}`, editProfile)}
              {ProfileCard("Сум / Дүүрэг:", `${userDetails?.user.town_district_living}`, editProfile)}
              {ProfileCard("Шуудангийн хаяг:", `${userDetails?.user.postal_address}`, editProfile)}
              {ProfileCard("Одоо оршин суугаа хаяг:", `${userDetails?.user.valid_address_living}`, editProfile)}
            </div>
            <div className={separatorLineStyle}></div>
            <div data-label="profile-card-section" className={profileCardStyle}>
              {ProfileCard("Эрдмийн зэрэг:", `${fieldEmptyOrNull(userDetails?.user.current_academic_degree)}`, editProfile)}
              {ProfileCard("Боловсролын түвшин:", `${userDetails?.user.education}`, editProfile)}
              {ProfileCard("Мэргэжлийн үнэмлэх:", `${fieldEmptyOrNull(userDetails?.user.profession_certification)}`, editProfile)}
            </div>
            <div className={separatorLineStyle}></div>
            <div data-label="profile-card-section" className={profileCardStyle}>
              {ProfileCard("Үнэмлэх:", `${fieldEmptyOrNull(userDetails?.user?.passport)}`, editProfile)}
              {ProfileCard("Жолооны үнэмлэх:", `${fieldEmptyOrNull(userDetails?.user.drivers_certificate)}`, editProfile)}
              {ProfileCard("Цэрэг:", `${fieldEmptyOrNull(userDetails?.user.military_service)}`, editProfile)}
              {ProfileCard("Гэрлэлтийн байдал:", `${fieldEmptyOrNull(mTranslate[String(userDetails?.user.married)])}`, editProfile)}
          </div>
        </div>    
      </div>
    </div>
  );
};
