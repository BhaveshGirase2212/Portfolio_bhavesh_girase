import React from "react";
import bannerImg from "../../assets/photo-C8q0KQHG.webp";

const ProjectCard = ({ title, main }) => {
  return (
    <div className="p-3 md:p-6 flex flex-col w-full sm:w-[300px] bg-[#0c0e19] shadow-xl shadow-slate-900 rounded-2xl">
      <img
        className="p-4 rounded-xl"
        src={bannerImg}
        alt="project"
      />

      <h3 className="px-4 text-xl md:text-2xl font-bold">
        {title}
      </h3>

      <p className="px-4 text-sm md:text-md py-2 text-gray-300">
        {main}
      </p>

      <div className="mt-2 p-2 md:p-4 flex gap-3">
        <button className="text-white py-2 px-4 hover:scale-105 duration-300 rounded-3xl bg-[#465697]">
          Demo
        </button>
        <button className="text-white py-2 px-4 hover:scale-105 duration-300 rounded-3xl bg-[#465697]">
          Code
        </button>
      </div>
    </div>
  );
};

export default ProjectCard;