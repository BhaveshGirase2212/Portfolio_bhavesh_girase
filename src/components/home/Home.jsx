import React from "react";
import avatarImg from "../../assets/OIP.webp";
import TextChange from "../TextChange";

const Home = () => {
  return (
<div className="text-white flex flex-col md:flex-row max-w-7xl mx-auto justify-between items-center p-10 md:p-20">      
      {/* Left Section */}
      <div className="md:w-2/4 md:pt-10">
        
        <h1 className="text-2xl md:text-6xl font-bold leading-normal tracking-tighter">
          <TextChange />
        </h1>

        <p className="text-sm md:text-2xl tracking-tight mt-4">
          Frontend developer building modern, responsive web apps.
Skilled in React and Tailwind CSS.




        </p>

        <button className="mt-5 md:mt-10 text-white py-2 px-4 text-sm md:text-lg hover:opacity-85 duration-300 hover:scale-105 font-semibold rounded-3xl bg-[#465697]">
          Contact Me
        </button>
      </div>

      {/* Right Image */}
      <div className="mt-10 md:mt-0">
        <img
          src={avatarImg}
          alt="Profile"
          className="w-72 md:w-96 rounded-full shadow-lg"
        />
      </div>
    </div>
  );
};

export default Home;