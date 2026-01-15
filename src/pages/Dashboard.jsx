

// // import React, { useContext } from "react";
// // import { ProjectContext } from "../context/ProjectContext";
// // import ProjectCard from "../components/ProjectCard";
// // import { Link } from "react-router-dom";
// // import { AiFillDelete } from "react-icons/ai";

// // export default function Dashboard() {
// //   const { projects, setProjects } = useContext(ProjectContext);

// //   const deleteProject = (id) => {
// //     if (window.confirm("Are you sure you want to delete this project?")) {
// //       setProjects(projects.filter(p => p.id !== id));
// //     }
// //   };

// //   return (
// //     <div className="p-6 max-w-6xl mx-auto">
// //       <div className="flex justify-between items-center mb-6">
// //         <h1 className="text-3xl font-bold">Project Dashboard</h1>
// //         <Link
// //           to="/create"
// //           className="bg-blue-600 text-white px-4 py-2 rounded shadow hover:bg-blue-700 transition"
// //         >
// //           + Create Project
// //         </Link>
// //       </div>

// //       {projects.length === 0 ? (
// //         <p className="text-gray-500 text-center mt-10">
// //           No projects yet. Click "Create Project" to add one.
// //         </p>
// //       ) : (
// //         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
// //           {projects.map((project) => (
// //             <div key={project.id} className="relative">
// //               {/* Delete icon always visible */}
// //               <AiFillDelete
// //                 onClick={() => deleteProject(project.id)}
// //                 className="absolute top-2 right-2 text-red-600 cursor-pointer bg-white rounded-full p-1 shadow-md z-10"
// //                 size={22}
// //               />
// //               <ProjectCard project={project} />
// //             </div>
// //           ))}
// //         </div>
// //       )}
// //     </div>
// //   );
// // }


// import React, { useContext } from "react";
// import { ProjectContext } from "../context/ProjectContext";
// import ProjectCard from "../components/ProjectCard";
// import { Link } from "react-router-dom";
// import { AiFillDelete } from "react-icons/ai";

// export default function Dashboard() {
//   const { projects, setProjects } = useContext(ProjectContext);

//   const deleteProject = (id) => {
//     if (window.confirm("Are you sure you want to delete this project?")) {
//       setProjects(projects.filter(p => p.id !== id));
//     }
//   };

//   return (
//     <div className="p-6 max-w-7xl mx-auto">
//       {/* Header */}
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
//         <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-800 mb-4 sm:mb-0">
//           Project Dashboard
//         </h1>
//         <Link
//           to="/create"
//           className="bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white px-5 py-2 rounded-lg shadow-lg transition-all duration-300 font-medium"
//         >
//           + Create Project
//         </Link>
//       </div>

//       {/* Empty state */}
//       {projects.length === 0 ? (
//         <p className="text-gray-500 text-center mt-20 text-lg">
//           No projects yet. Click <span className="font-semibold">"Create Project"</span> to add one.
//         </p>
//       ) : (
//         /* Project grid */
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
//           {projects.map((project) => (
//             <div
//               key={project.id}
//               className="relative group rounded-xl overflow-hidden"
//             >
//               {/* Delete icon */}
//               <AiFillDelete
//                 onClick={() => deleteProject(project.id)}
//                 className="absolute top-3 right-3 text-red-600 cursor-pointer bg-white rounded-full p-1 shadow-md z-10 transition transform hover:scale-110"
//                 size={24}
//               />
//               {/* Card wrapper with hover effect */}
//               <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
//                 <ProjectCard project={project} />
//               </div>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }
import React, { useContext } from "react";
import { ProjectContext } from "../context/ProjectContext";
import ProjectCard from "../components/ProjectCard";
import { Link } from "react-router-dom";
import { AiFillDelete } from "react-icons/ai";

export default function Dashboard() {
  const { projects, setProjects } = useContext(ProjectContext);

  const deleteProject = (id) => {
    if (window.confirm("Are you sure you want to delete this project?")) {
      setProjects(projects.filter(p => p.id !== id));
    }
  };

  return (
    <div className="min-h-screen bg-blue-100 p-10">
      {/* Container Box */}
      <div className="max-w-7xl mx-auto bg-black rounded-2xl shadow-lg p-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold mt-5 text-white">
              Project Dashboard
            </h1>
            <p className="text-white mt-5">Your projects at a glance</p>
          </div>
          <Link
            to="/create"
            className="bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white px-5 py-2 rounded-lg shadow-lg transition-all duration-300 font-medium mt-4 sm:mt-0"
          >
            + Create Project
          </Link>
        </div>

        {/* Subtitle */}
        <h2 className="text-xl font-semibold text-white mb-4">Project List</h2>

        {/* Empty state */}
        {projects.length === 0 ? (
          <div className="border border-dashed border-gray-300 rounded-lg py-10 text-center bg-gray-50">
            <p className="text-gray-500 text-lg">
              No projects yet. Click <span className="font-semibold">"Create Project"</span> to add one.
            </p>
          </div>
        ) : (
          /* Project grid */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <div
                key={project.id}
                className="relative group rounded-xl overflow-hidden"
              >
                {/* Delete icon */}
                <AiFillDelete
                  onClick={() => deleteProject(project.id)}
                  className="absolute top-3 right-3 text-red-600 cursor-pointer bg-white rounded-full p-1 shadow-md z-10 transition transform hover:scale-110"
                  size={24}
                />
                {/* Card wrapper with hover effect */}
                <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                  <ProjectCard project={project} />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
