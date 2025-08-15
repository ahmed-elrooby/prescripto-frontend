import Image from "next/image";
import React from "react";
import img1 from "../../../images/img-1.png";
import { BsPatchCheckFill } from "react-icons/bs";
import { IoMdInformationCircleOutline } from "react-icons/io";
import doc1 from "../../../images/doc1.png"
import doc2 from "../../../images/doc2.png"
import doc3 from "../../../images/doc3.png"
import doc4 from "../../../images/doc4.png"
import doc5 from "../../../images/doc5.png"
import Link from "next/link";
import { GoDot, GoDotFill } from "react-icons/go";
const page = () => {
    const dotors = [
      { id: 0, name: "Dr. Richard James",available:true,title:"General physician", img: doc1 },
      { id: 1, name: "Dr. Richard James",available:true,title:"General physician", img: doc2 },
      { id: 2, name: "Dr. Richard James",available:true,title:"General physician", img: doc3 },
      { id: 3, name: "Dr. Richard James",available:false,title:"General physician", img: doc4 },
      { id: 4, name: "Dr. Richard James",available:true,title:"General physician", img: doc5 },
    
  ];
  return (
    <>
      <section className="mb-4 ">
        <div className="lg:h-[370px] h-full  gap-[26px]  flex flex-col md:flex-row items-start">
          {/* left */}
          <div className="flex items-center justify-center w-full h-full md:w-1/4 rounded-xl bg-primary">
            <Image
              src={img1}
              className="w-full h-full "
              alt="img"
              width={300}
              height={350}
            />
          </div>
          {/* right */}
          <div className="w-full h-full min-h-full md:w-3/4">
          <div className="h-full  pr-[30px] w-full border pl-7 pt-3 pb-2 md:pt-7 border-secondary rounded-xl">
            <div className="flex items-center gap-1 mb-3 text-center">
              <h1 className="text-xl font-medium md:text-4xl">Dr. Richard James</h1>
              <BsPatchCheckFill size={24} className="text-primary" />
            </div>
            <div className="flex mb-5 gap-[7px] items-center">
              <h5 className="text-sm md:text-xl text-secondary">MBBS - General Physician</h5>
              <span className="px-3 py-1.5 border rounded-full border-secondary">
                2 years
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <span>About</span>
              <IoMdInformationCircleOutline />
            </div>
            <p className="w-full mb-7  pt-4 text-[16px] px-0 mx-0">
             Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies. Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective 
treatment strategies.
            </p>
            <div className="flex items-center text-[22px] gap-[2px]">
              Appointment fee: <span className="font-medium">$50</span> 
            </div>
             </div>
           
          </div>
        </div>
          <div className="md:ml-[25%] ml-0 min-h-full pl-0 mt-11 md:pl-[26px]">
<h1 className="mb-6 text-2xl font-medium">Booking slots</h1>
<div className="flex flex-col items-start h-full mb-12 overflow-x-scroll">
  <div className="flex items-center mb-7 gap-[15px]">
  <div className="flex flex-col items-center justify-center gap-3 px-3 py-8 text-xl font-medium transition-all border rounded-full cursor-pointer border-secondary hover:bg-primary hover:text-white">
    <h1>MON</h1>
    <span>10</span>
  </div>
  <div className="flex flex-col items-center justify-center gap-3 px-3 py-8 text-xl font-medium transition-all border rounded-full cursor-pointer border-secondary hover:bg-primary hover:text-white">
    <h1>MON</h1>
    <span>10</span>
  </div>
   <div className="flex flex-col items-center justify-center gap-3 px-3 py-8 text-xl font-medium transition-all border rounded-full cursor-pointer border-secondary hover:bg-primary hover:text-white">
    <h1>MON</h1>
    <span>10</span>
  </div>
   <div className="flex flex-col items-center justify-center gap-3 px-3 py-8 text-xl font-medium transition-all border rounded-full cursor-pointer border-secondary hover:bg-primary hover:text-white">
    <h1>MON</h1>
    <span>10</span>
  </div>
   <div className="flex flex-col items-center justify-center gap-3 px-3 py-8 text-xl font-medium transition-all border rounded-full cursor-pointer border-secondary hover:bg-primary hover:text-white">
    <h1>MON</h1>
    <span>10</span>
  </div>
   <div className="flex flex-col items-center justify-center gap-3 px-3 py-8 text-xl font-medium transition-all border rounded-full cursor-pointer border-secondary hover:bg-primary hover:text-white">
    <h1>MON</h1>
    <span>10</span>
  </div>
    <div className="flex flex-col items-center justify-center gap-3 px-3 py-8 text-xl font-medium transition-all border rounded-full cursor-pointer border-secondary hover:bg-primary hover:text-white">
    <h1>MON</h1>
    <span>10</span>
  </div>
</div>
<div className="flex h-full  items-center gap-2.5">
  <p className="px-2.5 py-2  transition-all border text-center rounded-full hover:bg-primary cursor-pointer hover:text-white border-secondary">8.00 am</p>
  <p className="px-2.5 py-2 transition-all border text-center rounded-full hover:bg-primary cursor-pointer hover:text-white border-secondary">8.30 am</p>
  <p className="px-2.5 py-2 transition-all border text-center rounded-full hover:bg-primary cursor-pointer hover:text-white border-secondary">9.00 am</p>
  <p className="px-2.5 py-2 transition-all border text-center rounded-full hover:bg-primary cursor-pointer hover:text-white border-secondary">9.30 am</p>
  <p className="px-2.5 py-2 transition-all border text-center rounded-full hover:bg-primary cursor-pointer hover:text-white border-secondary">10.00 am</p>
  <p className="px-2.5 py-2 transition-all border text-center rounded-full hover:bg-primary cursor-pointer hover:text-white border-secondary">10.30 am</p>
  <p className="px-2.5 py-2 transition-all border text-center rounded-full hover:bg-primary cursor-pointer hover:text-white border-secondary">11.00 am</p>
  <p className="px-2.5 py-2 transition-all border text-center rounded-full hover:bg-primary cursor-pointer hover:text-white border-secondary">11.30 am</p>
</div>
</div>
  <Link className="py-4 mt-12 text-white text-xl px-[50px] bg-primary transition-all hover:scale-100 rounded-full" href={"/"}>
Book an appointment
</Link>

        </div>
       
      
        {/* related doctors */}
        <section className="mt-[200px]">
          <div className="flex flex-col items-center justify-center">
            <h1 className="font-medium text-[40px]">Related Doctors</h1>
            <p className="text-lg text-secondary">Simply browse through our extensive list of trusted doctors.</p>
          </div>
          <div className="grid grid-cols-1 gap-3 pt-10 md:grid-cols-3 xl:grid-cols-5">
{
    dotors.map((ele)=>(
        <Link key={ele.id} href={`/Appointement/${ele.id}`} className="rounded-xl transition-all hover:shadow-lg hover:-translate-y-2 pb-[21px]  border border-[#C9D8FF]" >
            <div className="flex items-center justify-center rounded-t-xl bg-bg">
                <Image src={ele.img} alt={ele.name} className="h-[200px]" width={200} height={100}/>
            </div>
            <div className="flex flex-col items-start px-2 pt-2">
{ele.available?<div className="text-[#2DC71F] flex items-center gap-[6.5px]">
<GoDotFill className="text-[20px]" />
<span className="text-[15px]">Available</span>
</div>:<div className="text-[#2DC71F] flex items-center gap-[6.5px]">
<GoDot  className="text-[20px]" />
<span className="text-[15px]">Not Available</span></div>}
<div className="flex  flex-col gap-[2px]">
    <h1 className="text-[22px] w-max font-medium">{ele.name}</h1>
    <span className="text-secondary">{ele.title}</span>
</div>
            </div>
        </Link>
    ))
}
        </div>
        </section>
      </section>
    </>
  );
};

export default page;
