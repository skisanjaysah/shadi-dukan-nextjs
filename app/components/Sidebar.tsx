"use client";
import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const Sidebar = () => {

  const pathname = usePathname();

  const menu = [
    { href: "/dashboard", label: "Home", icon: "/images/icons/home.svg" },
    { href: "/create-music", label: "Create Music", icon: "/images/icons/create-music.svg" },
    { href: "/create-speech", label: "Create Speech", icon: "/images/icons/create-speech.svg" },
    { href: "/audio-edit", label: "Audio Edit", icon: "/images/icons/audio-edit.svg" },
    { href: "/todo", label: "Todo App", icon: "/images/icons/audio-edit.svg" },
  ];
  
  return (
    <aside className='fixed top-0 left-0 bottom-0 md:w-64 w-52 bg-white p-4 z-10'>
      <div className=''>
        <img src="/images/logo.png" alt="" />
      </div>
      <nav>
        <ul className="[&_li]:relative
    [&_li]:font-semibold
    [&_li>a]:flex
    [&_li>a]:items-center
    [&_li>a]:gap-1
    [&_li>a]:py-3
    [&_li.active>a]:text-primary-500
    [&_li>a>img]:icon-gray-500
    [&_li.active>a>img]:icon-primary-500
    [&_li]:before:content-['']
    [&_li]:before:absolute
    [&_li]:before:w-[3px]
    [&_li]:before:top-3
    [&_li]:before:bottom-3
    [&_li]:before:right-0
    [&_li]:before:rounded
    [&_li.active]:before:bg-primary-500">
          {menu.map((m) => (
          <li key={m.href} className={
                pathname === m.href
                  ? "active"   // ACTIVE PAGE STYLE
                  : "text-gray-400"
              }>
            <Link
              href={m.href}
              
            >
              <img src={m.icon} alt={m.label} width={20} />
              <span className='nav-text'>{m.label}</span>
            </Link>
          </li>
          ))}
        </ul>
      </nav>
    </aside>
  )
}

export default Sidebar