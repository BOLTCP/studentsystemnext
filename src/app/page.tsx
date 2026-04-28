'use client';
import { useRouter } from 'next/navigation';
import next from 'next';
import { useState, useRef, useEffect } from 'react';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import Image from 'next/image';
import loginLogo from '../../public/StudentSystemLoginScreenLogo.png';
import { studentAuth } from '../actions/auth';
import studentDashboard from './student/dashboard/[user_id]/page';

export default function LoginScreen() {
  const [loginName, setLoginName] = useState('');
  const hasFetched = useRef(false);
  const [passwordHash, setPasswordHash] = useState('');
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const router = useRouter();

  const handleRememberMeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setRememberMe(e.target.checked);
  };

  useEffect(() => {
    const storedUsername = localStorage.getItem('userName');
    const storedPassword = localStorage.getItem('password');
    if (storedUsername && storedPassword) {
      setLoginName(storedUsername);
      setPasswordHash(storedPassword);
      setRememberMe(true);
    }
  }, []);


  async function authAction(formData: FormData) {
    const result = await studentAuth(formData);

    if (rememberMe) {
      localStorage.setItem('userName', loginName);
      localStorage.setItem('password', passwordHash);
    } else {
        localStorage.removeItem('userName');
        localStorage.removeItem('password');
    }

    if (result?.status === 200) {
      if (result.data?.user_role === 'university_student') {
        router.push(`/student/dashboard/${result?.data?.user_id}`, );
      } else if (result.data?.user_role === 'teacher') {
        router.push(`/teacher/dashboard/${result?.data?.user_id}`, );
      }
    } else {
      setErrorMessage('Нэр эсвэл нууц үг буруу байна.');
    }
  }

  return (
    <div data-label="login-background" className="bg-blue-50 text-black items-center justify-center w-full h-screen flex">
      <div data-label="login-container" 
        className="w-full max-w-2xl h-min-screen flex p-6 bg-white rounded-2xl shadow-2xl flex-col gap-4"
      > 
        <h2 data-label="login-title" className="place-self-center align-self-center text-[#1e88e5] text-3xl pt-4">
          Нэвтрэх цонх
        </h2>
        {errorMessage && (
          <div data-label="error-message" 
            className="bg-red-300 border border-[#ff0000] items-center justify-center flex "
            role="alert"
          >
            <span className="block sm:inline">{errorMessage}</span>
          </div>
        )}
        <form id="login-form"
          action={authAction}
          data-label="inputs-and-logo" 
          className="flex flex-row align-center justify-between h-1/2"
        >
          <div data-label="inputs" className='h-full flex-col flex gap-6 p-4'>
            <div data-label="form-group" className="h-1/2 flex-col flex">
              <label data-label="form-label" className="text-lg">
                Нэвтрэх нэр :
              </label>
              <input
                name="loginName"
                type="text"
                id="loginName"
                className="w-full h-full border rounded-md text-2xl ps-4"
                value={loginName}
                onChange={(e) => setLoginName(e.target.value)}
              />
            </div>
            <div data-label="form-group" className="h-1/2 flex-col flex">
              <label htmlFor="password" data-label="form-label" className="text-lg">
                Нууц код :
              </label>
                <input
                  name="password"
                  type={isPasswordVisible ? 'text' : 'password'}
                  id="password"
                  className="w-full h-full border rounded-md text-2xl ps-4"
                  value={passwordHash}
                  onChange={(e) => setPasswordHash(e.target.value)}
                />
            </div>
            <div data-label="remember-me-group-and-password-toggle" className="flex flex-row items-center justify-between">
              <div data-label="remember-me-button-and-label" className="flex gap-2">
                <input
                id="rememberMe"
                type="checkbox"
                className="size-6"
                checked={rememberMe}
                onChange={handleRememberMeChange}
                />
                <label htmlFor="rememberMe" data-label="remember-me-label" className="">
                  Намайг санах
                </label>
              </div>
              <button
                type="button"
                onClick={() => setIsPasswordVisible(!isPasswordVisible)}
              >
                {isPasswordVisible ? <FaEye size={24} /> : <FaEyeSlash size={24} />}
              </button>
            </div>
          </div>
          <div data-label="logo" className="items-center justify-center w-full max-w-1/2 flex">
            <Image src={loginLogo} alt="loginLogo" loading="eager"></Image>
          </div>
        </form>
        <hr></hr>

        <div data-label="login-button-group"
          className="w-full justify-around align-center flex text-3xl p-4"
        >
          <button
            data-label="login-button"
            className="bg-green-500 hover:bg-green-600 text-white w-1/4 rounded-md border-black border-1"
            type="submit"
            form="login-form"
            disabled={isLoading}
          >
            {isLoading ? <div data-label="animate-spin" className=''></div> : 'Нэвтрэх'}
          </button>
          <button
            data-label="contact-button"
            className="bg-gray-500 hover:bg-gray-600 text-white rounded-md border-black border-1 w-1/3"
            type="button"
            onClick={() => /*navigate('/contact')*/ {}}
          >
            Холбогдох
          </button>
        </div>
        <div className="mt-4 text-center">
          <button
            data-label="signup-button"
            className="bg-blue-500 hover:bg-blue-600 text-white rounded-md border-black border-1 w-1/4"
            type="button"
            onClick={() => /*navigate('/admission_courses')*/ {}}
          >
            Хөтөлбөрт бүртгүүлэх
          </button>
        </div>
      </div>
    </div>
  );
};
