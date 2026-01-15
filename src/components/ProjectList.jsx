import React from "react";
import ProjectCard from "./ProjectCard";

export default function ProjectList({ projects }) {
  if (!projects.length) {
    return <p className="text-gray-500 text-center mt-10">No projects yet</p>;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  );
}
