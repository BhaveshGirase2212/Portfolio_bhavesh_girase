import React from "react";
import { MdOutlineEmail } from "react-icons/md";
import { CiLinkedin } from "react-icons/ci";
import { FaGithub } from "react-icons/fa";

const Footer = () => {
  return (
    <div
      id="Footer"
      className="flex flex-col md:flex-row justify-around bg-[#465697] text-white p-10 md:p-12 items-center"
    >
      {/* Left Section */}
      <div>
        <h1 className="text-2xl md:text-6xl font-bold">Contact</h1>
        <h3 className="text-sm md:text-2xl font-normal">
          Feel Free To reach out!
        </h3>
      </div>

      {/* Links Section */}
      <ul className="text-sm md:text-xl mt-5 md:mt-0 space-y-2">
        
        {/* Email */}
        <li>
          <a
            href="mailto:bhaveshrajput2212@gmail.com"
            className="flex gap-2 items-center hover:underline"
          >
            <MdOutlineEmail size={20} />
            bhaveshrajput2212@gmail.com
          </a>
        </li>

        {/* LinkedIn */}
        <li>
          <a
            href="https://www.linkedin.com/in/bhavesh-girase-760114330"
            target="_blank"
            rel="noopener noreferrer"
            className="flex gap-2 items-center hover:underline"
          >
            <CiLinkedin size={20} />
            linkedin.com/in/bhavesh-girase-760114330
          </a>
        </li>

        {/* GitHub */}
        <li>
          <a
            href="https://github.com/BhaveshGirase2212"
            target="_blank"
            rel="noopener noreferrer"
            className="flex gap-2 items-center hover:underline"
          >
            <FaGithub size={20} />
            github.com/BhaveshGirase2212
          </a>
        </li>

      </ul>
    </div>
  );
};

export default Footer;