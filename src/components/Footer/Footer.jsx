import Image from "next/image";
import Link from "next/link";
import React from "react";
import logo from "../../images/logo.svg";
const Footer = () => {
  return (
    <footer className="mx-4 pb-6 sm:mx-[10%]">
      <div className="flex flex-col py-6 border-0 md:border-b border-['#ADADAD'] items-center justify-between w-full gap-6 md:gap-56 md:flex-row">
        {/* one */}
        <div className="flex flex-col items-start w-full gap-10 md:w-1/2">
          <Link href={"/"}>
            <Image src={logo} alt="logo" />
          </Link>
          <p className="w-full text-lg text-secondary">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s, when an unknown printer took a galley of type
            and scrambled it to make a type specimen book.
          </p>
        </div>
        <div className="flex items-start justify-between w-full md:w-1/2">
             {/* two */}
             <div className="flex flex-col items-start gap-10 text-secondary">
              <h1 className="text-[22px]  font-semibold">COMPANY</h1>
              <ul className="flex flex-col items-start gap-2">
                <li>
                  <Link className="text-lg" href={"/"}>Home</Link>
                </li>
                <li>
                  <Link className="text-lg" href={"/"}>About us</Link>
                </li>
                <li>
                  <Link className="text-lg" href={"/"}>Contact us</Link>
                </li>
                <li>
                  <Link className="text-lg" href={"/"}>Privacy policy</Link>
                </li>
              </ul>
             </div>
        {/* three */}
        <div className="flex flex-col items-start gap-10 text-secondary">
          <h1 className="font-semibold text-[22px]">GET IN TOUCH</h1>
          <ul className="flex flex-col items-start gap-2.5">
            <li>+1-212-456-7890</li>
            <li>greatstackdev@gmail.com</li>
          </ul>
        </div>
        </div>
     
      </div>
      <span className="flex items-center justify-center mt-3 text-lg text-center">Copyright © 2024 GreatStack - All Right Reserved.</span>
    </footer>
  );
};

export default Footer;
