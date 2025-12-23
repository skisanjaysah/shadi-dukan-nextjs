"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import axios from "axios";
import { useRouter } from "next/navigation";

const Header = () => {
    const router = useRouter();

  const [isCollapsed, setIsCollapsed] = useState(false);

  const handleLogout = async () => {
    const res = await axios.get("/api/auth/logout");
    if (res.data.success) router.push("/login");
  };

  const handleToggle = () => {
    setIsCollapsed(!isCollapsed);
    // Add or remove class on <body>
    if (!isCollapsed) {
      document.body.classList.add("iscollapsed");
    } else {
      document.body.classList.remove("iscollapsed");
    }
  };

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10); // 10px স্ক্রল হলে bg active
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className='md:px-7 px-2 sticky top-2 z-1'>
      {/* <div className='flex justify-between items-center gap-3'> */}
      <div className={`md:px-3 px-2 py-2 flex justify-between items-center gap-3 border border-transparent rounded-xl transition-all duration-300
        ${scrolled ? "border-white backdrop-blur-sm bg-white/10 shadow-xl" : ""}
      `}>
        <button className='toggle-menu size-10 rounded-xl border border-gray-200 bg-white shadow-md flex justify-center items-center cursor-pointer hover:bg-gray-50 duration-100' onClick={handleToggle}>
          <img src="/images/icons/menu.svg" alt="" />
        </button>
        <ul className='inline-flex items-center md:gap-2 gap-1'>
          <li>
            <button className='size-10 rounded-xl border border-gray-200 bg-white shadow-md flex justify-center items-center cursor-pointer hover:bg-gray-50 duration-100'>
              <img src="/images/icons/bell.svg" alt="" />
            </button>
          </li>
          <li>
            <button className='size-10 rounded-xl border border-gray-200 bg-white shadow-md flex justify-center items-center cursor-pointer hover:bg-gray-50 duration-100'>
              <img src="/images/icons/search.svg" alt="" />
            </button>
          </li>
          <li>
            <button onClick={handleLogout} className='rounded-xl border border-gray-200 bg-white flex justify-center items-center overflow-hidden'>
              <img src="/images/user.jpg" alt="" className='size-full object-cover' />
              <span>Logout</span>
            </button>
          </li>
        </ul>
      </div>
    </header>
  )
}
export default Header