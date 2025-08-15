import Image from "next/image";
import React from "react";
import group from "../../images/group.png";
import home from "../../images/home.png";
import { IoIosArrowRoundForward } from "react-icons/io";
import Link from "next/link";

const Home = () => {
  return (
    <>
      <section>
        <div className="flex relative flex-col min-h-[600] h-full px-10 md:px-24 rounded md:flex-row bg-primary">
          {/* ---------- left side ------------ */}
          <div className="flex flex-col items-start w-full gap-4 pt-16 md:pt-48 ">
            <h1 className="text-2xl font-semibold text-white md:text-4xl">
              Book Appointment <br className="hidden md:block"/>
              With Trusted Doctors
            </h1>
            <div className="flex flex-col items-start gap-3 md:flex-row">
              <Image src={group} className="w-20" alt="one" width={60} height={30} />
              <p className="text-sm font-light text-gray-100 ">
                Simply browse through our extensive list of trusted doctors,{" "}
                <br className="hidden md:block"/>
                schedule your appointment hassle-free.
              </p>
            </div>

            <Link href={"#Speciality"} className="flex hover:scale-105 duration-300 text-[#595959] text-[16px] md:text-lg py-3 px-4 md:px-8 rounded-full bg-white items-center text-center align-middle gap-3 justify-center">
              Book appointment <IoIosArrowRoundForward size={24} />
            </Link>
          </div>
          {/* ---------- right side ------------ */}

          <div className="absolute bottom-0 right-0 w-full md:w-1/2">
            <Image src={home} alt="home" className="h-auto md:h-[500px] w-full" />
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
