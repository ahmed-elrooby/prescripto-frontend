import Image from 'next/image'
import React from 'react'
import img from "../../images/doc1.png"
const MyAppointement = () => {
  return <>
  <section className='py-32'>
   
        <h1 className='mb-6 text-2xl font-medium text-secondary' >My appointments</h1>
        <div className='w-full gap-5 border-t border-[#D1D1D1]'>
            {/* one */}
            <div className='border-b flex flex-col md:flex-row  justify-between items-start md:items-end  border-[#D1D1D1]'>
      <div className='flex flex-col items-start w-full gap-6 pb-6 mt-6 md:items-center md:w-auto md:flex-row '>


{/* image */}
             <div className='md:h-[200px] w-full md:w-[160px] bg-[#EAEFFF]   rounded-md'>
      <Image
        src={img}
        alt='Dr. Richard James'
        width={130}
        height={180}
        className='object-cover w-full h-full'
      />
    </div>
                <div>
                    <h1 className='font-medium mb-1 text-[22px]'>Dr. Richard James</h1>
                    <span className='text-lg text-secondary'>General physician</span>
                    <div className='flex flex-col items-start gap-2 pt-5 pb-2'>
                        <h1 className='text-lg font-medium text-secondary'>Address:</h1>
                        <p className='text-secondary'>57th Cross, Richmond <br/>
Circle, Church Road, London</p>
                    </div>
                    <p className='font-medium text-secondary'>Date & Time:<span className='font-normal'> 25, July, 2024 |  8:30 PM</span></p>
                </div>
      </div>
      <div className='flex flex-col items-center w-full gap-4 mb-5 md:w-auto '>
        <button className='py-3.5  md:w-[220px] w-full rounded-[4px] border border-red-500 transition-all hover:bg-red-500 hover:text-white text-red-500 hover:border-red-500'>Cancel appointment</button>
                <button className='py-3.5 md:w-[220px] w-full rounded-[4px] border bg-primary text-white transition-all hover:bg-white hover:text-primary border-primary '>Pay here</button>

      </div>
            </div>


            {/* two */}
           <div className='border-b flex flex-col md:flex-row  justify-between items-start md:items-end  border-[#D1D1D1]'>
      <div className='flex flex-col items-start w-full gap-6 pb-6 mt-6 md:items-center md:w-auto md:flex-row '>


{/* image */}
             <div className='md:h-[200px] w-full md:w-[160px] bg-[#EAEFFF]   rounded-md'>
      <Image
        src={img}
        alt='Dr. Richard James'
        width={130}
        height={180}
        className='object-cover w-full h-full'
      />
    </div>
                <div>
                    <h1 className='font-medium mb-1 text-[22px]'>Dr. Richard James</h1>
                    <span className='text-lg text-secondary'>General physician</span>
                    <div className='flex flex-col items-start gap-2 pt-5 pb-2'>
                        <h1 className='text-lg font-medium text-secondary'>Address:</h1>
                        <p className='text-secondary'>57th Cross, Richmond <br/>
Circle, Church Road, London</p>
                    </div>
                    <p className='font-medium text-secondary'>Date & Time:<span className='font-normal'> 25, July, 2024 |  8:30 PM</span></p>
                </div>
      </div>
      <div className='flex flex-col items-center w-full gap-4 mb-5 md:w-auto '>
        <button className='py-3.5  md:w-[220px] w-full rounded-[4px] border border-red-500 transition-all hover:bg-red-500 hover:text-white text-red-500 hover:border-red-500'>Cancel appointment</button>
                <button className='py-3.5 md:w-[220px] w-full rounded-[4px] border bg-primary text-white transition-all hover:bg-white hover:text-primary border-primary '>Pay here</button>

      </div>
            </div>
           
        </div>
  </section>
  </>
}

export default MyAppointement
