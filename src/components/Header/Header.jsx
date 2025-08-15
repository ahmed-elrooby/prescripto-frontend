"use client";
import Link from "next/link";
import React, { useState } from "react";
import logo from "../../images/logo.svg";
import profile from "../../images/profile_img.svg";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { RiArrowDropUpLine } from "react-icons/ri";
import { HiMenuAlt3 } from "react-icons/hi";
import { IoClose } from "react-icons/io5";

const Header = () => {
  const router = useRouter();
  const path = usePathname();
  const [token, setToken] = useState(true);
  const [open, setOpen] = useState(false);
  const [openM, setOpenM] = useState(false);

  const handleOpen = () => {
    setOpen(!open);
  };
const handleMenue =()=>{
    setOpenM(!openM)
}
  const links = [
    { id: 1, content: "Home", href: "/" },
    { id: 2, content: "all Doctors", href: "/Doctors" },
    { id: 3, content: "About", href: "/About" },
    { id: 4, content: "Contact", href: "/Contact" },
  ];
  return (
    <>
      <header className=" mb-5 mx-4 sm:mx-[10%] ">
        <nav className='flex  py-4 items-center border-b border-["#ADADAD"] justify-between'>
          <Image
            onClick={() => {
              router.push("/");
            }}
            src={logo}
            alt="logo"
            className="cursor-pointer w-44"
            width={46}
            height={46}
          />
          <ul className="items-center justify-center hidden gap-3 md:flex">
            {links.map((ele) => {
              return (
                <Link
                key={ele.id}
                  className={`font-medium transition-all hover:text-primary relative ${ele.href === path?"text-primary":"text-black"}   group  transition-all p-0   text-sm uppercase`}
                  href={ele.href}
                >
                  <li className="py-1 " key={ele.id}>
                    {ele.content}
                  </li>
                  <hr
                    className={`w-3/5 h-0.5  ${
                      ele.href === path ? "block" : "hidden"
                    }  group-hover:block bg-primary outline-none border-none mx-auto`}
                  />
                </Link>
              );
            })}
          </ul>

          <div className="flex items-center gap-4">
            <div>
              {!token ? (
                <button className="px-[32px] flex items-center justify-center py-[10px] text-lg font-normal text-white rounded-full bg-primary">
                  create accoun
                </button>
              ) : (
                <div
                  onClick={handleOpen}
                  className="relative flex items-center gap-2 transition-all duration-100 cursor-pointer "
                >
                  <Image
                    src={profile}
                    className="w-12 "
                    width={49}
                    height={49}
                    alt="logo"
                  />
                  <RiArrowDropUpLine />
                  {open && (
                    <div className="bg-[#F8F8F8] shadow-lg z-[10000] min-w-44 w-full flex flex-col items-start gap-4 absolute p-4 rounded top-1  mt-16 right-0">
                      <Link href={"/Profile"} className="text-lg font-[400] text-secondary transition-all hover:text-black">
                        My Profile
                      </Link>
                      <Link href={"/MyAppointement"} className="text-lg font-[400] text-secondary transition-all hover:text-black">
                        My Appointments
                      </Link>
                      <p className="text-lg font-[400] text-secondary transition-all hover:text-black">
                        Logout{" "}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
            <div className="block md:hidden">
<div className="block md:hidden relative w-[26px] h-[26px]">
  <HiMenuAlt3
    onClick={handleMenue}
    size={26}
    className={`absolute top-0 left-0 transition-transform duration-300 ${
      openM ? "opacity-0 rotate-90 scale-0" : "opacity-100 rotate-0 scale-100"
    }`}
  />
  <IoClose
    onClick={handleMenue}
    size={26}
    className={`absolute top-0 left-0 transition-transform duration-300 ${
      openM ? "opacity-100 rotate-0 scale-100" : "opacity-0 rotate-90 scale-0"
    }`}
  />
</div>

          {
            openM &&     <ul className="absolute z-[1000] top-0 flex flex-col p-4 rounded  bg-[#F8F8F8] min-w-44 items-start gap-3 mt-24 right-4 md:hidden">
                {links.map((ele) => {
                  return (
                  <Link
                key={ele.id}
                  className={`font-medium w-full transition-all hover:text-primary relative ${ele.href === path?"text-primary":"text-black"}   group  transition-all p-0   text-sm uppercase`}
                  href={ele.href}
                >
                  <li className="py-1 " key={ele.id}>
                    {ele.content}
                  </li>
                  <hr
                    className={`w-3/5 h-0.5  ${
                      ele.href === path ? "block" : "hidden"
                    }  group-hover:block bg-primary outline-none border-none `}
                  />
                </Link>
                  );
                })}
              </ul>
          }
            </div>
          </div>
        </nav>
      </header>
    </>
  );
};

export default Header;
