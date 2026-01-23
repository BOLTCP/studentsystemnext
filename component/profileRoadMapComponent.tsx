'use client';
import { userDetails, uRTranslate, iATranslate, yCTranslate, sCTranslate, mSTranslate, gTranslate, mTranslate } from '@/src/types/userdetails';
import { fieldEmptyOrNull } from '@/src/lib/utils';
import { useEffect, useRef, useState } from 'react';
import Image from "next/image";
import userIcon from '@/src/public/user.png';
import updownarrows from '@/src/public/updownarrows.png';
import { overflowIndicator } from '@/src/lib/utils';
import { HideAttribution, ShowAttribution } from './renderAttribution';

const separatorLineStyle = "w-[85%] outline outline-[1px] outline-gray-300 align-center mx-auto";
const profileCardStyle = "w-full bg-white p-4 grid grid-cols-[repeat(auto-fit,minmax(15vw,1fr))] content-start gap-6 items-start justify-start text-black";

export default function ProfileCardComponent({ userDetails }: { userDetails: any }) {
  const { elementRef: ref1, isOverflowing: overflowing1 } = overflowIndicator();
  const { elementRef: ref2, isOverflowing: overflowing2 } = overflowIndicator();
  console.log("User Details in ProfileCardComponent:", userDetails);

  const ProfileCard = (label: string, value: string ) => (
    <div data-label='profile-card' className="p-2 flex flex-col items-center justify-center">
      <h3 data-label='profile-card-label' className="break-normal text-center w-full overflow-hidden text-gray-400">{label}</h3>
      <p data-label='profile-card-value' className="wrap-break-word text-center w-full overflow-hidden">{value}</p>
    </div>
  );

  return (
    <div data-label="profile-container" className="w-auto h-[calc(100vh-10rem)] grid-cols-7 rounded-md outline-2 outline-gray-300 m-10 items-start justify-start flex flex-col overflow-y-auto no-scrollbar">
      <div className="w-full h-full bg-white p-4 flex flex-col gap-10 overflow-y-auto no-scrollbar">


        <div ref={ref1} className="h-1/2 p-6 bg-white rounded-xl shadow-xl border border-gray-300">

          {overflowing1 && 
            <Image onMouseEnter={() => ShowAttribution(
            'Sort icons created by Dave Gandy - Flaticon',
            ' https://www.flaticon.com/free-icon/sort-arrows-couple-pointing-up-and-down_25756?term=up+and+down&page=1&position=10&origin=search&related_id=25756'
            )}
            onMouseLeave={() => HideAttribution()}
            src={updownarrows} alt="assignment" className="absolute left-0 bottom-10 w-10 opacity-20" />
          }

          <h3 className="text-lg font-bold mb-6">Roadmap</h3>
          
          <div className="relative ml-4">
            <div className="absolute left-3 top-2 bottom-2 w-0.5 bg-gray-200"></div>

            <div className="relative mb-8 pl-10">
              <div className="absolute left-0 top-1 w-6 h-6 rounded-full bg-green-500 flex items-center justify-center border-4 border-white shadow">
                <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"></path></svg>
              </div>
              <h4 className="font-semibold text-gray-900">1-р курс</h4>
              <p className="text-sm text-gray-500">Амжилттай дуусгасан • 2023-2024</p>
            </div>

            <div className="relative mb-8 pl-10">
              <div className="absolute left-0 top-1 w-6 h-6 rounded-full bg-blue-600 animate-pulse border-4 border-white shadow"></div>
              <h4 className="font-semibold text-blue-600">Одоогийн: 2-р курс</h4>
              <p className="text-sm text-gray-600 mb-2">Нийт 18 кредит судалж байна</p>
              <div className="w-full bg-gray-100 rounded-full h-1.5 max-w-xs">
                <div className="bg-blue-600 h-1.5 rounded-full w-[65%]"></div>
              </div>
            </div>

            <div className="relative pl-10">
              <div className="absolute left-0 top-1 w-6 h-6 rounded-full bg-gray-200 border-4 border-white shadow"></div>
              <h4 className="font-semibold text-gray-400">Төгсөлт</h4>
              <p className="text-sm text-gray-400">Хүлээгдэж буй: 2027 он</p>
            </div>
          </div>
        </div>  

        <div className="h-1/2 p-6 bg-white rounded-xl shadow-xl border border-gray-300">
          <h3 className="text-lg font-bold mb-6">Journey</h3>
          
          <div className="relative ml-4">
            <div className="absolute left-3 top-2 bottom-2 w-0.5 border-gray-300"></div>

            <div className="relative mb-8 pl-10">
              <div className="absolute left-0 top-1 w-6 h-6 rounded-full bg-green-500 flex items-center justify-center border-4 border-white shadow">
                <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"></path></svg>
              </div>
              <h4 className="font-semibold text-gray-900">1-р курс</h4>
              <p className="text-sm text-gray-500">Амжилттай дуусгасан • 2023-2024</p>
            </div>

            <div className="relative mb-8 pl-10">
              <div className="absolute left-0 top-1 w-6 h-6 rounded-full bg-blue-600 animate-pulse border-4 border-white shadow"></div>
              <h4 className="font-semibold text-blue-600">Одоогийн: 2-р курс</h4>
              <p className="text-sm text-gray-600 mb-2">Нийт 18 кредит судалж байна</p>
              <div className="w-full bg-gray-100 rounded-full h-1.5 max-w-xs">
                <div className="bg-blue-600 h-1.5 rounded-full w-[65%]"></div>
              </div>
            </div>

            <div className="relative pl-10">
              <div className="absolute left-0 top-1 w-6 h-6 rounded-full bg-gray-200 border-4 border-white shadow"></div>
              <h4 className="font-semibold text-gray-400">Төгсөлт</h4>
              <p className="text-sm text-gray-400">Хүлээгдэж буй: 2027 он</p>
            </div>
          </div>
        </div>  

      </div>
    </div>
  );
};