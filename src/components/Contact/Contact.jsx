import Image from 'next/image'
import React from 'react'
import contact from "../../images/contact.png"
const Contact = () => {
  return <>
  <section className='min-h-full mx-4 pb-6 sm:mx-[10%]'>
<h1 className='flex justify-center text-2xl md:text-3xl gap-1 mt-3 md:mt-11 mb-[30px] md:mb-[88px] text-secondary'>CONTACT <span className='font-bold text-black'>Us</span></h1>
<div className='flex flex-col items-center justify-center gap-12 md:flex-row'>
    {/* left */}
    <div>
        <Image width={500} height={400} className='md:w-[500px] w-full h-[500px]' src={contact} alt='contact'/>
    </div>
    {/* right */}
    <div className='flex flex-col items-start gap-12'>
        <div className='flex flex-col items-start gap-5'>
        <h3 className='text-2xl font-semibold text-secondary'>Our OFFICE</h3>
<p className='text-lg text-secondary'>54709 Willms Station 
Suite 350, Washington, USA</p>
<div className='flex flex-col items-start text-lg text-secondary'>
    <span >Tel: (415) 555‑0132</span>
    <p className=' w-max'>Email: greatstackdev@gmail.com</p>
</div>
        </div>
        <div className='flex flex-col items-start gap-5 text-secondary'>
<h1 className='text-2xl font-semibold '>Careers at PRESCRIPTO</h1>
<p>Learn more about our teams and job openings.</p>
        </div>
        <button className='w-full px-10 py-5 border md:w-auto border-secondary'>Explore Jobs</button>
    </div>
</div>
  </section>
  </>
}

export default Contact
