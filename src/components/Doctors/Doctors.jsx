import React from 'react'
import img1 from "../../images/img-1.png"
import img2 from "../../images/img-2.png"
import img3 from "../../images/img-3.png"
import img4 from "../../images/img-12.png"
import img5 from "../../images/img-5.png"
import img6 from "../../images/img-6.png"
import img7 from "../../images/img-7.png"
import img8 from "../../images/img-8.png"
import img9 from "../../images/img-9.png"
import img10 from "../../images/img-10.png"
import img11 from "../../images/img-11.png"
import img12 from "../../images/img-12.png"
import img13 from "../../images/img-13.png"
import Link from 'next/link'
import Image from 'next/image'
import { GoDot, GoDotFill } from 'react-icons/go'

const Doctors = () => {
       const dotors = [
      { id: 0, name: "Dr. Richard James",available:true,title:"General physician", img: img1 },
      { id: 1, name: "Dr. Richard James",available:true,title:"General physician", img: img2 },
      { id: 2, name: "Dr. Richard James",available:true,title:"General physician", img: img3 },
      { id: 3, name: "Dr. Richard James",available:false,title:"General physician", img: img4 },
      { id: 4, name: "Dr. Richard James",available:true,title:"General physician", img: img5 },
      { id: 5, name: "Dr. Richard James",available:true,title:"General physician", img: img6 },
      { id: 6, name: "Dr. Richard James",available:false,title:"General physician", img: img7 },
      { id: 7, name: "Dr. Richard James",available:true,title:"General physician", img: img8 },
      { id: 8, name: "Dr. Richard James",available:false,title:"General physician", img: img9 },
      { id: 9, name: "Dr. Richard James",available:true,title:"General physician", img: img10 },
      { id: 10, name: "Dr. Richard James",available:true,title:"General physician", img: img11 },
      { id: 11, name: "Dr. Richard James",available:true,title:"General physician", img: img12 },
      { id: 12, name: "Dr. Richard James",available:true,title:"General physician", img: img13 },
      { id: 13, name: "Dr. Richard James",available:true,title:"General physician", img: img3 },
  
  ];
  return <>
  <section>
       <div className="grid grid-cols-1 gap-6 md:grid-cols-3 xl:grid-cols-4">
{
    dotors.map((ele)=>(
        <Link href={`/Appointement/${ele.id}`} key={ele.id} className="rounded-xl transition-all hover:shadow-lg hover:-translate-y-2 pb-[21px]  border border-[#C9D8FF]" >
            <div className="flex items-center justify-center rounded-t-xl bg-bg">
                <Image alt={ele.name} src={ele.img} className="h-[200px]" width={180} height={100}/>
            </div>
            <div className="flex flex-col items-start px-2 pt-2">
{ele.available?<div className="text-[#2DC71F] flex items-center gap-[6.5px]">
<GoDotFill className="text-[20px]" />
<span className="text-[15px]">Available</span>
</div>:<div className="text-[#2DC71F] flex items-center gap-[6.5px]">
<GoDot  className="text-[20px]" />
<span className="text-[15px]">Not Available</span></div>}
<div className="flex  flex-col gap-[2px]">
    <h1 className="text-lg font-medium w-max">{ele.name}</h1>
    <span className="text-secondary">{ele.title}</span>
</div>
            </div>
        </Link>
    ))
}
        </div>
  </section>
  </>
}

export default Doctors
