import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import appointment from "../../images/appointment.png"

const Appointement = () => {
  return <>
  <section className='relative mx-3 mt-[150px] pb-5 md:pb-0 rounded-xl bg-primary h-full md:h-[350px] max-h-full'>
    <div className='flex flex-col-reverse items-center justify-between px-3 md:px-12 md:flex-row'>
        {/* left */}
        <div className='flex flex-col w-full md:w-3/4 items-start  gap-9 pt-[92px]'>
            <h1 className='text-[23px] md:text-[36px] font-medium md:font-bold text-white'>Book Appointment <br className='hidden md:block'/>
With 100+ Trusted Doctors</h1>
<Link className='flex justify-center w-full px-8 py-4 text-xl transition-all bg-white rounded-full md:w-auto text-primary hover:scale-90 md:hover:scale-110' href={"/"}>Create account</Link>
        </div>
        {/* right */}
        <div className='w-full md:w-1/4'>
            <Image  className='md:absolute static md:-right-4 md:w-[486px] w-full md:-top-[92px]' src={appointment} width={486} height={400} alt='doc'/>
        </div>
    </div>
  </section>
  
  </>
}

export default Appointement
