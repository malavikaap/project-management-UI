import React from "react";
import { Link } from "react-router-dom";
import ProgressBar from "./ProgressBar";
import { AiOutlineCalendar } from "react-icons/ai";

export default function ProjectCard({ project }) {
  const totalTasks = project.tasks?.length || 0;
  const completedTasks = project.tasks?.filter(t => t.status === "Done").length || 0;

  const statusColor = (status) => {
    switch (status) {
      case "Completed": return "bg-green-100 text-green-800";
      case "In Progress": return "bg-yellow-100 text-yellow-800";
      case "Planned": return "bg-blue-100 text-blue-800";
      case "On Hold": return "bg-gray-100 text-gray-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const priorityColor = (priority) => {
    switch (priority) {
      case "High": return "bg-red-100 text-red-800";
      case "Medium": return "bg-yellow-100 text-yellow-800";
      case "Low": return "bg-green-100 text-green-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getInitials = (name) => {
    if (!name) return "";
    return name
      .split(" ")
      .map(n => n[0].toUpperCase())
      .join("");
  };

  return (
    <Link to={`/project/${project.id}`}>
      <div className="border rounded-xl p-5 bg-white shadow-md hover:shadow-xl transition transform hover:-translate-y-1 flex flex-col justify-between min-h-[280px] relative">

        <div>
          <h2 className="text-xl font-semibold">{project.name}</h2>
        </div>

        <div className="mt-4">
          <ProgressBar completed={completedTasks} total={totalTasks} />
        </div>

        <div className="flex justify-between items-center mt-4">
          <span className={`px-3 py-1 text-sm rounded-full font-medium ${statusColor(project.status)}`}>
            {project.status}
          </span>

          <span className={`px-3 py-1 text-sm rounded-full font-medium ${priorityColor(project.priority)}`}>
            {project.priority}
          </span>
        </div>

        <div className="flex justify-between items-center mt-4">

          <div className="text-sm text-gray-500">
            Tasks: {totalTasks}
          </div>

          <div className="flex -space-x-2">
            {project.assignees?.map((assignee, idx) => (
              <div
                key={idx}
                className="w-7 h-7 rounded-full bg-gray-300 text-gray-800 text-xs font-semibold flex items-center justify-center border-2 border-white"
                title={assignee}
              >
                {getInitials(assignee)}
              </div>
            ))}
          </div>

        </div>

        <div className="flex items-center gap-1 text-sm text-gray-500 mt-2">
          <AiOutlineCalendar />
          <span>{project.endDate || "No date"}</span>
        </div>

      </div>
    </Link>
  );
}
