// import { StrictMode } from 'react'
// import { createRoot } from 'react-dom/client'
// import './index.css'
// import App from './App.jsx'
// import { ProjectProvider } from './context/ProjectContext.jsx'

// createRoot(document.getElementById('root')).render(
//   <ProjectProvider >
//     <App />
//   </ProjectProvider>
// )


import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { ProjectProvider } from "./context/ProjectContext";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ProjectProvider>
      <App />  {/* App must go inside ProjectProvider */}
    </ProjectProvider>
  </React.StrictMode>
);
