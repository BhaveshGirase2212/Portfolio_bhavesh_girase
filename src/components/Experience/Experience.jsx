import React from "react";
import { FaCss3, FaFigma, FaHtml5, FaJs, FaReact } from "react-icons/fa";
import { SiRedis, SiMongodb } from "react-icons/si";

const Experience = () => {
  return (
    <div id="Experience" className="p-10 md:p-24">
      <h1 className="text-2xl md:text-4xl text-white font-bold">
        Skills & Projects
      </h1>

      <div className="flex flex-wrap items-center justify-around">

        {/* SKILLS */}
        <div className="flex flex-wrap md:w-2/5 gap-8 md:p-12 py-10">
          <span className="p-3 bg-zinc-950 rounded-2xl">
            <FaHtml5 color="#E34F26" size={50} />
          </span>
          <span className="p-3 bg-zinc-950 rounded-2xl">
            <FaCss3 color="#1572B6" size={50} />
          </span>
          <span className="p-3 bg-zinc-950 rounded-2xl">
            <FaJs color="#F7DF1E" size={50} />
          </span>
          <span className="p-3 bg-zinc-950 rounded-2xl">
            <FaReact color="#61DAFB" size={50} />
          </span>
          <span className="p-3 bg-zinc-950 rounded-2xl">
            <SiMongodb color="#47A248" size={50} />
          </span>
          <span className="p-3 bg-zinc-950 rounded-2xl">
            <SiRedis color="#FF4438" size={50} />
          </span>
          <span className="p-3 bg-zinc-950 rounded-2xl">
            <FaFigma color="#F24E1E" size={50} />
          </span>
        </div>

        {/* PROJECTS */}
        <div>

          <div className="bg-slate-950 bg-opacity-45 mt-4 rounded-lg p-4">
            <h2 className="text-white font-semibold">Portfolio Website</h2>
            <p className="text-sm text-gray-300">
              Built using React & Tailwind CSS
            </p>
            <ul className="text-sm text-gray-300 p-2">
              <li>- Responsive personal portfolio</li>
              <li>- Showcases skills and projects</li>
            </ul>
          </div>

          <div className="bg-slate-950 bg-opacity-45 mt-4 rounded-lg p-4">
            <h2 className="text-white font-semibold">
              AI Mental Health Assistant
            </h2>
            <p className="text-sm text-gray-300">
              Built using Python & Streamlit
            </p>
            <ul className="text-sm text-gray-300 p-2">
              <li>- Detects user sentiment</li>
              <li>- Suggests basic interventions</li>
            </ul>
          </div>

          <div className="bg-slate-950 bg-opacity-45 mt-4 rounded-lg p-4">
            <h2 className="text-white font-semibold">Learning & Practice</h2>
            <p className="text-sm text-gray-300">
              Continuous Skill Development
            </p>
            <ul className="text-sm text-gray-300 p-2">
              <li>- Practicing DSA problems</li>
              <li>- Building mini React projects</li>
              <li>- Exploring backend technologies</li>
            </ul>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Experience;