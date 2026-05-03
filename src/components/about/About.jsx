import React from "react";
import AboutImg from "../../assets/OIP.webp";
import { IoArrowForward } from "react-icons/io5";

const About = () => {
  return (
    <div
      id="About"
      className="text-white md:flex items-center justify-center bg-black bg-opacity-30 shadow-xl mx-0 md:mx-20 rounded-lg p-10 md:p-12"
    >
      <div className="w-full">
        <h2 className="text-2xl md:text-4xl font-bold mb-6">About</h2>

        <div className="flex flex-col md:flex-row items-center gap-10">

          {/* Image */}
          <img
            src={AboutImg}
            alt="About"
            className="w-64 md:w-80 rounded-lg shadow-lg"
          />

          {/* Content */}
          <ul>

            {/* Item 1 */}
            <li className="flex gap-3 py-4">
              <IoArrowForward size={25} className="mt-1" />
              <div className="max-w-md">
                <h3 className="text-xl md:text-2xl font-semibold">
                  Frontend Developer
                </h3>
                <p className="text-sm md:text-base">
                  Building modern and responsive user interfaces using React and Tailwind CSS.
                </p>
              </div>
            </li>

            {/* Item 2 */}
            <li className="flex gap-3 py-4">
              <IoArrowForward size={25} className="mt-1" />
              <div className="max-w-md">
                <h3 className="text-xl md:text-2xl font-semibold">
                  Database Developer
                </h3>
                <p className="text-sm md:text-base">
                  Designing and managing efficient databases for scalable applications.
                </p>
              </div>
            </li>

            {/* Item 3 */}
            <li className="flex gap-3 py-4">
              <IoArrowForward size={25} className="mt-1" />
              <div className="max-w-md">
                <h3 className="text-xl md:text-2xl font-semibold">
                  Backend Developer
                </h3>
                <p className="text-sm md:text-base">
                  Creating secure and high-performance server-side logic.
                </p>
              </div>
            </li>

          </ul>
        </div>
      </div>
    </div>
  );
};

export default About;