import React from "react";
import ProjectCard from "./ProjectCard";

const Projects = () => {
  return (
    <div id="Projects" className="p-10 md:p-24 text-white">
      <h1 className="text-2xl md:text-4xl font-bold">Projects</h1>

      <div className="py-12 px-8 flex flex-wrap gap-5">

        <ProjectCard
          title="Blogging Website"
          main="A blogging platform built using Next.js with responsive UI and modern components."
        />

        <ProjectCard
          title="YouTube Clone"
          main="A YouTube clone built using React with video UI, search layout, and responsive design."
        />

        <ProjectCard
          title="Netflix Clone"
          main="A Netflix-style web app built using React with movie banners and clean UI."
        />

      </div>
    </div>
  );
};

export default Projects;