// "use client";
// import { basepath } from '@/app/common/constants';
// import { usePathname, useRouter } from 'next/navigation';
// import { Disclosure, Menu, MenuButton, MenuItem, MenuItems, Transition } from "@headlessui/react";
// import React, { Fragment, useState } from 'react';
// import useUserData from "@/app/hooks/userData";
// import ButtonLoginHeader from "@/app/Component/buttons/header_login_btn_component";
// import { ChevronDownIcon } from "@heroicons/react/24/outline";
// import classNames from "@/app/helper/add_class";
// import { signOut } from "@/app/Component/cookie/index"

// type HeaderProps = {
//     background: string;
//   };
 
//   // const profileNavigation = [
//   //   {
//   //     menuId: 0,
//   //     menuName: "Home",
//   //     menuUrl: "/",
//   //     imageId: null,

//   //     menuSequencePriority: 1,
//   //   },
//   //   {
//   //     menuId: 1,
//   //     menuName: "Dashboard",
//   //     menuUrl: "/profile",
//   //     imageId: null,

//   //     menuSequencePriority: 1,
//   //   },
//   //   {
//   //     menuId: 2,
//   //     menuName: "Achievement",
//   //     menuUrl: "/profile/my-achivement",
//   //     imageId: null,

//   //     menuSequencePriority: 2,
//   //   },
//   //   {
//   //     menuId: 3,
//   //     menuName: "Notification",
//   //     menuUrl: "/profile/my-notification",
//   //     imageId: null,

//   //     menuSequencePriority: 3,
//   //   },
//   //   {
//   //     menuId: 4,
//   //     menuName: "Upcoming Webinar",
//   //     menuUrl: "/profile/upcoming-webinar",
//   //     imageId: null,

//   //     menuSequencePriority: 4,
//   //   },
//   //   {
//   //     menuId: 5,
//   //     menuName: "Talk to us",
//   //     menuUrl: "/profile/talk-to-us",
//   //     imageId: null,

//   //     menuSequencePriority: 5,
//   //   },
//   //   {
//   //     menuId: 6,
//   //     menuName: "Purchase History",
//   //     menuUrl: "/profile/my-history",
//   //     imageId: null,

//   //     menuSequencePriority: 6,
//   //   },
//   // ];
 
//   const Header: React.FC<HeaderProps> = ({ background }) => {
//  const { userData, isLoading } = useUserData();
//     const router = useRouter();
//     const [menuOpen, setMenuOpen] = useState(false);

//     const toggleNav = () => setMenuOpen(!menuOpen);
//     const path=usePathname()
// console.log(path=="/"?"HOME":"ABOUT");

//     return (
//         <>
//             <nav className="bg-transparent text-white p-2 items-center w-full z-50 sticky top-0 " style={{backgroundColor:background}}>
//                 <div className="flex justify-between items-center">
//                     <div>
//                         <img
//                             src={`${basepath}/MetaCognitivelogobg.png`}
//                             className="w-28 md:w-36 cursor-pointer"
//                             onClick={() => router.push('/')}
//                             alt="Logo"
//                         />
//                     </div>

//                     <div className="md:hidden">
//                         <button
//                             onClick={toggleNav}
//                             aria-label={menuOpen ? "Close menu" : "Open menu"}
//                             className="text-3xl focus:outline-none"
//                         >
//                             {menuOpen ? '✕' : '☰'}
//                         </button>
//                     </div>

//                     <div className="hidden md:flex gap-8">
//                         <span
//                             className={`hover:cursor-pointer hover:text-lg hover:font-bold ${path=='/'?"underline font-bold":""}`}
//                             onClick={() => router.push('/')}
//                         >
//                             Home
//                         </span>
//                         <span
//                             className={`hover:cursor-pointer hover:text-lg hover:font-bold ${path=='/About'?"underline font-bold":""}`}
//                             onClick={() => router.push('/About')}
//                         >
//                             Who We Are
//                         </span>
//                         <span
//                             className={`hover:cursor-pointer hover:text-lg hover:font-bold ${path=='/Offers'?"underline font-bold":""}`}
//                             onClick={() => router.push('/Offers')}
//                         >
//                             What We Offer
//                         </span>
//                         <span
//                             className={`hover:cursor-pointer hover:text-lg hover:font-bold ${path=='/ContactUs'?"underline font-bold":""}`}
//                             onClick={() => router.push('/ContactUs')}
//                         >
//                             Contact Us
//                         </span>
//                         {path == "/auth/signin" ? (
//                   <></>
//                 ) : (
//                   <div className="absolute inset-y-0 right-0 flex items-center  md:static md:inset-auto md:ml-6 md:pr-0">
//                     {isLoading ? (
//                       <div className="w-32"></div>
//                     ) : userData === null ? (
//                       <ButtonLoginHeader/>
                     
//                     ) : (
//                       <Menu as="div" className="relative ml-3">
//                         <div>
//                           <MenuButton className="relative flex rounded-full bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-800">
//                             <span className="absolute -inset-1.5" />

//                             {
//                               // pathname.includes("profile") ?
//                               <div className="text-white flex justify-end items-center gap-2 ">
//                                 Hello{" "}
//                                 <span className="text-red-400">
//                                   {userData?.firstName
//                                     ? userData?.firstName
//                                     : userData["UserCredential.username"]}
//                                 </span>
//                                 <ChevronDownIcon className="text-text_grey_one h-4 w-4" />
//                               </div>
//                             }
//                           </MenuButton>
//                         </div>
//                         <Transition
//                           as={Fragment}
//                           enter="transition ease-out duration-100"
//                           enterFrom="transform opacity-0 scale-95"
//                           enterTo="transform opacity-100 scale-100"
//                           leave="transition ease-in duration-75"
//                           leaveFrom="transform opacity-100 scale-100"
//                           leaveTo="transform opacity-0 scale-95"
//                         >
//                           <MenuItems className="absolute cursor-pointer right-0 z-10 mt-2 w-48 origin-top-right rounded-md bg-white py-1 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
//                             <MenuItem>
//                               {({ active }) => (
//                                 <a
//                                   onClick={(e) => {
//                                     router.push("/profile");
//                                   }}
//                                   className={classNames(
//                                     active ? "bg-gray-100" : "",
//                                     "block px-4 py-2 text-sm text-gray-700"
//                                   )}
//                                 >
//                                   Dashboard
//                                 </a>
//                               )}
//                             </MenuItem>
//                             <MenuItem>
//                               {({ active }) => (
//                                 <a
//                                   onClick={(e) => {
//                                     router.push("/profile/update");
//                                   }}
//                                   className={classNames(
//                                     active ? "bg-gray-100" : "",
//                                     "block px-4 py-2 text-sm text-gray-700"
//                                   )}
//                                 >
//                                   Your Profile
//                                 </a>
//                               )}
//                             </MenuItem>

//                             <MenuItem>
//                               {({ active }) => (
//                                 <a
//                                   onClick={(e) => {
//                                     localStorage.clear();
//                                     signOut();
//                                     router.push("/");
//                                 window.location.reload();

//                                   }}
//                                   className={classNames(
//                                     active ? "bg-gray-100" : "",
//                                     "block px-4 py-2 text-sm text-gray-700"
//                                   )}
//                                 >
//                                   Sign out
//                                 </a>
//                               )}
//                             </MenuItem>
//                           </MenuItems>
//                         </Transition>
//                       </Menu>
//                     )}
//                   </div>
//                 )}
//                     </div>
//                 </div>
//             </nav>

//             <div
//                 className={`fixed top-0 left-0 h-full w-full bg-black z-40 text-white transition-all duration-500 transform ${
//                     menuOpen ? 'translate-x-0' : '-translate-x-full'
//                 }`}
//             >
//                 <div className="flex flex-col space-y-8 pt-24 text-start ml-10 cursor-pointer">
//                     <span
//                         className={`text-2xl hover:text-gray-300 `}
//                         onClick={() => {
//                             setMenuOpen(false);
//                             router.push('/');
//                         }}
//                     >
//                         Home
//                     </span>
//                     <span
//                         className="text-2xl hover:text-gray-300"
//                         onClick={() => {
//                             setMenuOpen(false);
//                             router.push('/About');
//                         }}
//                     >
//                         Who We Are
//                     </span>
//                     <span
//                         className="text-2xl hover:text-gray-300"
//                         onClick={() => {
//                             setMenuOpen(false);
//                             router.push('/Offers');
//                         }}
//                     >
//                         What We Offer
//                     </span>
//                     <span
//                         className="text-2xl hover:text-gray-300"
//                         onClick={() => {
//                             setMenuOpen(false);
//                             router.push('/ContactUs');
//                         }}
//                     >
//                         Contact Us
//                     </span>
//                     {/* <div className='w-[20vw]'>  <ButtonLoginHeader/></div> */}
                  
//                 </div>
            
//             </div>
          
//         </>
//     );
// }

// export default Header;


"use client";

import { Fragment, useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Menu, Transition } from "@headlessui/react";
import { ChevronDownIcon } from "@heroicons/react/20/solid";
import useUserData from "@/app/hooks/userData";
import ButtonLoginHeader from "@/app/Component/buttons/header_login_btn_component";
import { signOut } from "../cookie/index";

export default function Header() {
  const router = useRouter();
  const path = usePathname();
  const { userData, isLoading } = useUserData();
  const [background, setBackground] = useState("transparent");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);
  //const toggleSidebar = () => setSidebarOpen(!sidebarOpen);
     const toggleProfileMenu = () => setProfileMenuOpen(!profileMenuOpen);

  useEffect(() => {
    const handleScroll = () => {
      setBackground(window.scrollY > 50 ? "#000000" : "transparent");
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const defaultMenu = [
    { name: "Home", url: "/" },
    { name: "Who We Are", url: "/About" },
        { name: "Our Products", url: "/Products" },
    { name: "What We Offer", url: "/Offers" },
    { name: "Contact Us", url: "/ContactUs" },
  ];

  const profileMenu = [
        { name: "Dashboard", url: "/profile" },
        { name: "Achievement", url: "/profile/my-achivement" },
        { name: "Notification", url: "/profile/my-notification" },
        { name: "Upcoming Webinar", url: "/profile/upcoming-webinar" },
        { name: "Talk to Us", url: "/profile/talk-to-us" },
        { name: "Purchase History", url: "/profile/my-history" },
      ];

  return (
    <nav className="bg-transparent text-white p-2 items-center w-full z-50 sticky top-0" style={{ backgroundColor: background }}>
      <div className="flex justify-between items-center">
        {/* Logo */}
        <div>
          <img
            src="/mct_logo2.png"
            className="w-28 md:w-36 cursor-pointer"
            onClick={() => router.push("/")}
            alt="Logo"
          />
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center gap-4">
          {/* Login Button in Mobile View */}
          {isLoading ? (
            <div className="w-20"></div>
          ) : userData === null ? (
            <ButtonLoginHeader />
          ) : (
            <Menu as="div" className="relative">
              <Menu.Button className="flex items-center text-white gap-2">
                Hello <span className="text-purple-600">{userData?.firstName || userData["UserCredential.username"]}</span>
                <ChevronDownIcon className="h-4 w-4" />
              </Menu.Button>
              <Transition
                as={Fragment}
                enter="transition ease-out duration-100"
                enterFrom="transform opacity-0 scale-95"
                enterTo="transform opacity-100 scale-100"
                leave="transition ease-in duration-75"
                leaveFrom="transform opacity-100 scale-100"
                leaveTo="transform opacity-0 scale-95"
              >
                <Menu.Items className="absolute cursor-pointer right-0 z-10 mt-2 w-48 origin-top-right rounded-md bg-white py-1 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                      <Menu.Item>
                        {({ active }) => (
                          <a
                            onClick={() => router.push("/profile")}
                            className={`${active ? "bg-gray-100" : ""} block px-4 py-2 text-sm text-gray-700`}
                          >
                            Dashboard
                          </a>
                        )}
                      </Menu.Item>
                      <Menu.Item>
                        {({ active }) => (
                          <a onClick={() => router.push("/profile/update")} className={`${active ? "bg-gray-100" : ""} block px-4 py-2 text-sm text-gray-700`}>Your Profile</a>
                        )}
                      </Menu.Item>
                      <Menu.Item>
                        {({ active }) => (
                          <a
                            onClick={() => {
                              localStorage.clear();
                              signOut()
                              router.push("/");
                              window.location.reload();
                            }}
                            className={`${active ? "bg-gray-100" : ""} block px-4 py-2 text-sm text-gray-700`}
                          >
                            Sign out
                          </a>
                        )}
                      </Menu.Item>
                    </Menu.Items>
              </Transition>
            </Menu>
          )}
          <button onClick={toggleSidebar} className="text-3xl focus:outline-none">
            {sidebarOpen ? "✕" : "☰"}
          </button>
        </div>

        {/* Desktop Navigation & Login Button */}
        <div className="hidden md:flex gap-8 items-center">
          {defaultMenu.map((item, index) => (
            <span
              key={index}
              className={`hover:cursor-pointer hover:text-lg hover:font-bold ${path === item.url ? "underline font-bold" : ""}`}
              onClick={() => router.push(item.url)}
            >
              {item.name}
            </span>
          ))}
          {isLoading ? (
            <div className="w-32"></div>
          ) : userData === null ? (
            <ButtonLoginHeader />
          ) : (
            <Menu as="div" className="relative">
              <Menu.Button className="flex items-center text-white gap-2">
                Hello <span className="text-purple-600">{userData?.firstName || userData["UserCredential.username"]}</span>
                <ChevronDownIcon className="h-4 w-4" />
              </Menu.Button>
              <Transition
                as={Fragment}
                enter="transition ease-out duration-100"
                enterFrom="transform opacity-0 scale-95"
                enterTo="transform opacity-100 scale-100"
                leave="transition ease-in duration-75"
                leaveFrom="transform opacity-100 scale-100"
                leaveTo="transform opacity-0 scale-95"
              >
                <Menu.Items className="absolute cursor-pointer right-0 z-10 mt-2 w-48 origin-top-right rounded-md bg-white py-1 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                      <Menu.Item>
                        {({ active }) => (
                          <a
                            onClick={() => router.push("/profile")}
                            className={`${active ? "bg-gray-100" : ""} block px-4 py-2 text-sm text-gray-700`}
                          >
                            Dashboard
                          </a>
                        )}
                      </Menu.Item>
                      <Menu.Item>
                        {({ active }) => (
                          <a onClick={() => router.push("/profile/update")} className={`${active ? "bg-gray-100" : ""} block px-4 py-2 text-sm text-gray-700`}>Your Profile</a>
                        )}
                      </Menu.Item>
                      <Menu.Item>
                        {({ active }) => (
                          <a
                            onClick={() => {
                              localStorage.clear();
                              signOut()
                              router.push("/");
                              window.location.reload();
                            }}
                            className={`${active ? "bg-gray-100" : ""} block px-4 py-2 text-sm text-gray-700`}
                          >
                            Sign out
                          </a>
                        )}
                      </Menu.Item>
                    </Menu.Items>
              </Transition>
            </Menu>
          )}
        </div>
      </div>

      {/* Mobile Sidebar */}
      <div className={`fixed top-0 left-0 h-full w-[70%] bg-black z-40 text-white p-6 transition-transform ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} overflow-y-scroll max-h-screen scrollbar-hide` }>
        <div className="flex flex-col space-y-8 pt-24 cursor-pointer ">
          {defaultMenu.map((item, index) => (
            <span key={index} className="text-2xl hover:text-cyan-300" onClick={() => { setSidebarOpen(false); router.push(item.url); }}>
              {item.name}
            </span>
          ))}
          {path.includes("/profile") && (
            <>
              <button onClick={toggleProfileMenu} className="text-xl text-gray-400 hover:text-white mt-4">
                {profileMenuOpen ? "▲ Hide LMS Menu" : "▼ Show LMS Menu"}
              </button>
              {profileMenuOpen && profileMenu.map((item, index) => (
                <span key={index} className="text-2xl hover:text-cyan-300" onClick={() => { setSidebarOpen(false); router.push(item.url); }}>
                  {item.name}
                </span>
              ))}
              
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
