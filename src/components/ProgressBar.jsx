
// import React from "react";

// export default function ProgressBar({ completed, total }) {
//   const percent = total === 0 ? 0 : Math.round((completed / total) * 100);

//   return (
//     <div className="w-full">
//       {/* Bar */}
//       <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
//         <div
//           className="bg-blue-500 h-3 rounded-full transition-all duration-300"
//           style={{ width: `${percent}%` }}
//         />
//       </div>

//       {/* Text BELOW bar */}
//       <p className="text-xs text-gray-500 mt-1">{percent}% completed</p>
//     </div>
//   );
// }
import React from "react";

export default function ProgressBar({ completed, total }) {
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <div className="w-full">
      {/* Bar */}
      <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
        <div
          className="bg-blue-500 h-3 rounded-full transition-all duration-300"
          style={{ width: `${percent}%` }}
        />
      </div>

      {/* Text BELOW bar */}
      <p className="text-xs text-gray-500 mt-1">{percent}% completed</p>
    </div>
  );
}
