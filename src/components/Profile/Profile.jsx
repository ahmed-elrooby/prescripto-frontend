import Image from 'next/image'
import React from 'react'
import profile from "../../images/profile.png"
import upload from "../../images/upload_area.png"

const Profile = () => {
  return <>
  <section className='min-h-screen mb-6 md:mb-28 mt-[51px]'>
    <form action="" className='w-full md:w-[650px] max-w-full'>
    <div className='flex items-center gap-5'>
      <Image alt='profile' src={profile} width={160} height={160} className='object-cover w-[100px] md:w-[150px] rounded-lg ' /> 
        <label htmlFor="upload" className='overflow-hidden cursor-pointer'>
          <Image src={upload} alt='upload' width={160} height={160} className='object-cover w-[100px] md:w-[150px]'/>
        <input type="file" name="" className='hidden' id="upload" />
        </label>
    </div>
    <input className='border-none mt-8 text-2xl md:text-[32px] outline-none font-medium text-black py-2' type="text" name="name" id="name" defaultValue={"Ahmed eid "} />
    <hr className='h-[2px] text-secondary'/>
    <div className='mt-6 '>
      <span className='text-[16px] text-secondary underline  pt-6'>CONTACT INFORMATION</span>
      <div className='flex mt-[21px] flex-col items-start gap-[23px]'>
        <div className='flex items-center w-full md:w-auto gap-2 md:gap-[74px] text-sm md:text-lg '>
        <label className=' min-w-fit md:min-w-[100px]' htmlFor="">Email id:</label>
        <input type="email" name="email" id="email" defaultValue={"ahmedalrooby@gmail.com"} className='border-none outline-none text-primary ' />
      </div>


       <div className='flex items-center w-full md:w-auto gap-2 md:gap-[74px] text-lg '>
        <label className= 'min-w-fit md:min-w-[100px]'  htmlFor="">Phone:</label>
        <input type="text" name="phone" id="phone" defaultValue={"01554247018"} className='border-none outline-none text-primary ' />
      </div>


       <div className='flex items-center gap-2 w-full md:w-auto md:gap-[74px] text-lg '>
        <label className= 'min-w-fit md:min-w-[100px]' htmlFor="">Address:</label>
        <input type="text" name="address" id="address" 
        defaultValue={"57th Cross, Richmond rcle, Church Road, London"} className='border-none outline-none md:w-full w-fit text-secondary ' />
      </div>
      </div>
    </div>

    <div className='mt-9 '>
      <span className='text-[16px] text-secondary underline  pt-6'>BASIC INFORMATION</span>
      <div className='flex mt-[21px] flex-col items-start gap-[23px]'>
        <div className='flex items-center w-full md:w-auto gap-2 md:gap-[74px] text-lg '>
        <label className=' min-w-fit md:min-w-[100px]' htmlFor="">Gender:</label>
<select defaultValue={"Male"} className='mb-2 bg-transparent outline-none appearance-none cursor-pointer text-secondary' name="gender" id="gender">
  <option value="Male">Male</option>
  <option value="Female">Female</option>
</select>
      </div>


       <div className='flex w-full md:w-auto items-center gap-2 md:gap-[74px] text-lg '>
        <label className= 'min-w-fit md:min-w-[100px]' htmlFor="">Birthday:</label>
        <input type="text" name="birthday" id="birthday" defaultValue={"20 July, 2024"} className='border-none outline-none text-secondary ' />
      </div>


       
      </div>
    </div>
    <div className='flex mt-[61px] items-center gap-2 md:gap-3'>
      <button className='md:w-[100px] w-fit px-4 md:px-1 py-2 text-lg transition-all border rounded-full border-primary text-secondary hover:bg-primary hover:text-white'>Edit</button>
      <button className='px-3 py-2 text-lg transition-all border rounded-full w-fit md:px-9 border-primary text-secondary hover:bg-primary hover:text-white'>Save information</button>
    </div>
    </form>
  </section>
  </>
}

export default Profile
