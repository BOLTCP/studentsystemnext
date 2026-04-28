import { useState, useEffect, useRef, useLayoutEffect } from 'react';
import { GetFileBase64 } from '../actions/filerecieve';
import { getUserData } from '../actions/students';

function collapseUserDetails() {
  const getHeight = window.screen.height;
  console.log(getHeight);
}

const RESIZE_DEBOUNCE_TIME = 150; 

function useIsResizing(): boolean {
  const [isResizing, setIsResizing] = useState<boolean>(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout> | undefined;

    const handleResize = () => {
      setIsResizing(true);

      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      timeoutRef.current = setTimeout(() => {
        setIsResizing(false);
      }, RESIZE_DEBOUNCE_TIME);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  return isResizing;
}

function overflowIndicator() {
  const [isOverflowing, setIsOverflowing] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);

  const checkOverflow = () => {
    if (elementRef.current) {
      const { scrollHeight, clientHeight } = elementRef.current;
      setIsOverflowing(scrollHeight > clientHeight);
    }
  };

  useLayoutEffect(() => {
    checkOverflow();

    window.addEventListener('resize', checkOverflow);

    const observer = new ResizeObserver(checkOverflow);
    if (elementRef.current) observer.observe(elementRef.current);

    return () => {
      window.removeEventListener('resize', checkOverflow);
      observer.disconnect();
    };
  }, []);

  return { elementRef, isOverflowing };
}

function saveSideBarState(isOpen: boolean) {
  localStorage.setItem('sidebarState', isOpen ? 'open' : 'closed');
}

function getSideBarState() { 
  const state = localStorage.getItem('sidebarState') === 'open' ? true : localStorage.getItem('sidebarState') === 'closed' ? false : true;
  return state;
} 

function sidebarStateNumber() : number {
  const state = localStorage.getItem('sidebarState') === 'open' ? 64 : localStorage.getItem('sidebarState') === 'closed' ? 0 : 64;
  return state;
}

function fieldEmptyOrNull(value: any): string {
  const result = value === null || value === undefined || value === '' || value === '*' ? 'Мэдээлэл байхгүй' : value;
  return result;
}

const convertRawMilitaryToStandard = (military: string | number): string => {
  let timeStr = military.toString().padStart(4, '0');

  const hours24 = parseInt(timeStr.slice(0, 2), 10);
  const minutes = parseInt(timeStr.slice(2, 4), 10);

  if (hours24 > 23 || minutes > 59) return "Invalid Time";

  const period = hours24 >= 12 ? 'PM' : 'AM';
  
  //const hours12 = hours24 % 12 || 12;

  const displayHours = hours24.toString().padStart(2, '0');
  const displayMinutes = minutes.toString().padStart(2, '0');

  return `${displayHours}:${displayMinutes} ${period}`;
};

export { collapseUserDetails, useIsResizing, overflowIndicator, saveSideBarState, getSideBarState, sidebarStateNumber, fieldEmptyOrNull, convertRawMilitaryToStandard }