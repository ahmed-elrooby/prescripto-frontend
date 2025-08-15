import React from 'react'
import one from "../../images/1.svg"
import two from "../../images/2.svg"
import three from "../../images/3.svg"
import four from "../../images/4.svg"
import five from "../../images/5.svg"
import sex from "../../images/6.svg"
import Image from 'next/image'
import Link from 'next/link'

const Speciality = () => {
    const speciality =[
        {id:0,title:"General physician",img:one},
        {id:1,title:"Gynecologist",img:two},
        {id:2,title:"Dermatologist",img:three},
        {id:3,title:"Pediatricians",img:four},
        {id:4,title:"Neurologist",img:five},
        {id:5,title:"Gastroenterologist",img:sex},
    ]
  return <>
  <section id='Speciality' className='flex flex-col items-center justify-center gap-16 pt-28'>
<div className='flex flex-col items-center gap-1 text-center'>
        <h1 className='text-[40px] font-medium' >Find by Speciality </h1>
    <p className='text-lg w-full md:w-[576px] py-6 text-secondary'>Simply browse through our extensive list of trusted doctors, schedule your appointment hassle-free.</p>
 
</div>
  <div className='flex flex-col items-center justify-center gap-8 overflow-x-scroll md:flex-row'>
{
    speciality.map((item)=>(<Link href={"/"} className='flex flex-col items-center gap-6 pt-2 transition-all duration-100 hover:-translate-y-1 ' key={item.id}>
<Image src={item.img} alt={item.title} width={80} height={80}/>
<p className='text-lg text-secondary'>{item.title}</p>
    </Link>))
}
  </div>
  </section>
  
  </>
}

export default Speciality
