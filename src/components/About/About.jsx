import React from "react";
import about from "../../images/about.png";
import Image from "next/image";
const About = () => {
  return (
    <>
      <section className="my-5">
        <h1 className="flex justify-center items-start text-2xl md:text-3xl gap-1 mt-3 md:mt-11 mb-[30px] md:mb-[88px] text-secondary">
          ABOUT <span className="font-bold text-black">Us</span>
        </h1>

        <div className="flex flex-col items-center justify-center gap-4 md:gap-16 md:flex-row">
          {/* left */}
          <div className="w-full md:w-1/2">
            <Image
              src={about}
              className="w-full max-h-full h-[445px]"
              width={538}
              height={455}
              alt="about"
            />
          </div>
          {/* right */}
          <div className="w-full md:w-3/4">
            <div className="flex flex-col items-start gap-6 text-lg text-secondary">
              <p>
                Welcome to Prescripto, your trusted partner in managing your
                healthcare needs conveniently and efficiently. At Prescripto, we
                understand the challenges individuals face when it comes to
                scheduling doctor appointments and managing their health
                records.
              </p>
              <p>
                Prescripto is committed to excellence in healthcare technology.
                We continuously strive to enhance our platform, integrating the
                latest advancements to improve user experience and deliver
                superior service. Whether you're booking your first appointment
                or managing ongoing care, Prescripto is here to support you
                every step of the way.
              </p>
            </div>
            <div className="mt-6">
              <h1 className="text-lg font-bold mb-7 text-secondary">
                Our Vision
              </h1>
              <p>
                Our vision at Prescripto is to create a seamless healthcare
                experience for every user. We aim to bridge the gap between
                patients and healthcare providers, making it easier for you to
                access the care you need, when you need it.
              </p>
            </div>
          </div>
        </div>

        <div>
          <h1 className="mt-20 text-2xl text-secondary">
            Why <span className="font-semibold text-black ">Choose Us</span>{" "}
          </h1>

          <div className="flex items-center mt-[29px]">
            <div className="border flex-col flex p-8 justify-center items-start gap-11 w-[535px] border-secondary">
              <h1 className="text-lg font-semibold">Efficiency:</h1>
              <p className="text-lg text-secondary">
                Streamlined appointment scheduling that fits into your busy
                lifestyle.
              </p>
            </div>
            <div className="border flex-col border-l-0 flex p-8 justify-center items-start gap-11 w-[535px] border-secondary">
              <h1 className="text-lg font-semibold">Convenience:</h1>
              <p className="text-lg text-secondary">
              Access to a network of trusted healthcare professionals in your area.
              </p>
            </div>
            <div className="border flex-col border-l-0 flex p-8 justify-center items-start gap-11 w-[535px] border-secondary">
              <h1 className="text-lg font-semibold">Personalization:</h1>
              <p className="text-lg text-secondary">
                Tailored recommendations and reminders to help you stay on top of your health.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
