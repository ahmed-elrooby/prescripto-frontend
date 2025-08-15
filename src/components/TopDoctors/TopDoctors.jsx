import { GoDot, GoDotFill } from "react-icons/go";

import React from "react";
import doc1 from "../../images/doc1.png"
import doc2 from "../../images/doc2.png"
import doc3 from "../../images/doc3.png"
import doc4 from "../../images/doc4.png"
import doc5 from "../../images/doc5.png"
import Link from "next/link";
import Image from "next/image";
const TopDoctors = () => {
  const dotors = [
    { id: 0, name: "Dr. Richard James",available:true,title:"General physician", img: doc1 },
    { id: 1, name: "Dr. Richard James",available:true,title:"General physician", img: doc2 },
    { id: 2, name: "Dr. Richard James",available:true,title:"General physician", img: doc3 },
    { id: 3, name: "Dr. Richard James",available:false,title:"General physician", img: doc4 },
    { id: 4, name: "Dr. Richard James",available:true,title:"General physician", img: doc5 },
    { id: 5, name: "Dr. Richard James",available:true,title:"General physician", img: doc1 },
    { id: 6, name: "Dr. Richard James",available:false,title:"General physician", img: doc2 },
    { id: 7, name: "Dr. Richard James",available:true,title:"General physician", img: doc3 },
    { id: 8, name: "Dr. Richard James",available:false,title:"General physician", img: doc4 },
    { id: 9, name: "Dr. Richard James",available:true,title:"General physician", img: doc5 },

];
  return (
    <>
      <section className="min-h-full pt-28">
        <div className="flex flex-col items-center justify-center gap-2 py-4 text-center">
          <h1 className="text-[40px] font-medium">Top Doctors to Book</h1>
          <p className="text-lg text-secondary">
            Simply browse through our extensive list of trusted doctors.{" "}
          </p>
        </div>
        <div className="grid grid-cols-1 gap-4 pt-10 md:grid-cols-3 xl:grid-cols-5">
{
    dotors.map((ele)=>(
        <Link href={`/Appointement/${ele.id}`} key={ele.id} className="rounded-xl transition-all hover:shadow-lg hover:-translate-y-2 pb-[21px]  border border-[#C9D8FF]" >
            <div className="flex items-center justify-center rounded-t-xl bg-bg">
                <Image alt={ele.name} src={ele.img} className="h-[200px]" width={200} height={100}/>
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
        <Link href={"/"} className="block px-10 py-3 mx-auto mt-16 rounded-full w-fit bg-bg text-secondary">more</Link>
      </section>
    </>
  );
};

export default TopDoctors;
