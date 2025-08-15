"use client"
import Link from 'next/link'
import { usePathname } from 'next/navigation';
import React, { useState } from 'react'
import { AiOutlineArrowRight } from "react-icons/ai";
import { AiOutlineArrowLeft } from "react-icons/ai";

const AsideDocs = () => {
    const [show,setShow] = useState(false)

    const handleShow = ()=>{
        setShow(!show)
    }
      const links = [
    { id: 1, content: "General physician", href: "/Doctors" },
    { id: 2, content: "Gynecologist", href: "/" },
    { id: 3, content: "Dermatologist", href: "/About" },
    { id: 4, content: "Pediatricians", href: "/Contact" },
    { id: 5, content: "Neurologist", href: "/Contact" },
    { id: 6, content: "Gastroenterologist", href: "/Contact" },
  ];
  const pathname =usePathname()
  return <>
  <aside>
    <ul className='md:flex hidden  flex-col gap-3.5 items-start'>
        {
            links.map((ele)=>(<li key={ele.id} className='w-[243px] max-w-full '>
            <Link className={` block transition-all hover:bg-[#E2E5FF]  w-full rounded-lg border ${pathname === ele.href ? "bg-[#E2E5FF]":""} border-[#B4B4B4] py-4 pl-[18px]`} href={ele.href}>{ele.content}</Link>
        </li>))
        }
       {/* mobile */}
       
   

      
    </ul>
  <div className="relative block md:hidden">
  <div onClick={handleShow} className='fixed z-50 flex items-center justify-center w-12 h-12 border rounded-full top-36 left-4 border-primary'>
      <AiOutlineArrowRight
      
      size={26}
      className={` transition-transform duration-300 ${
        show ? "opacity-0 rotate-90 scale-0" : "opacity-100 rotate-0 scale-100"
      }`}
    />
  </div>
    <div onClick={handleShow} className='fixed z-50 flex items-center justify-center w-12 h-12 border rounded-full top-36 left-4 border-primary'>

    <AiOutlineArrowLeft
      onClick={handleShow}
      size={26}
      className={`  transition-transform duration-300 ${
        show ? "opacity-100 rotate-0 scale-100" : "opacity-0 rotate-90 scale-0"
      }`}
    />
    </div>
  </div>

     {
        show &&             <ul className='fixed top-48 left-0 w-[70%] h-full bg-white z-40 p-4 flex flex-col gap-3.5 shadow-lg transition-transform duration-300'>

        {
            links.map((ele)=>(<li key={ele.id} className='w-[263px] max-w-full '>
            <Link className={` block transition-all hover:bg-[#E2E5FF]  w-full rounded-lg border ${pathname === ele.href ? "bg-[#E2E5FF]":""} border-[#B4B4B4] py-4 pl-[18px]`} href={ele.href}>{ele.content}</Link>
        </li>))
        }
       {/* mobile */}
       
   

      
    </ul>
     }
  </aside>
  </>
}

export default AsideDocs
