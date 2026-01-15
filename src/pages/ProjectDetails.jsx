

import React, { useContext, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ProjectContext } from "../context/ProjectContext";
import ProgressBar from "../components/ProgressBar";
import { AiFillDelete, AiOutlineEdit } from "react-icons/ai";

export default function ProjectDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { projects, setProjects } = useContext(ProjectContext);

  const project = projects.find(p => String(p.id) === String(id));
  if (!project) return <p className="p-6">Project not found</p>;

  /* ================= TASK STATE ================= */
  const [taskName, setTaskName] = useState("");
  const [taskDesc, setTaskDesc] = useState("");
  const [taskUser, setTaskUser] = useState("");
  const [taskStatus, setTaskStatus] = useState("Todo");

  /* ================= REMINDER STATE ================= */
  const [reminderText, setReminderText] = useState("");
  const [reminderDate, setReminderDate] = useState("");

  /* ================= PROGRESS ================= */
  const totalTasks = project.tasks?.length || 0;
  const completedTasks =
    project.tasks?.filter(t => t.status === "Done").length || 0;

  /* ================= TASK FUNCTIONS ================= */
  const addTask = () => {
    if (!taskName || !taskUser) {
      alert("Task name and assigned user required");
      return;
    }

    setProjects(projects.map(p =>
      p.id === project.id
        ? {
            ...p,
            tasks: [
              ...p.tasks,
              {
                id: Date.now(),
                name: taskName,
                description: taskDesc,
                assignedUser: taskUser,
                status: taskStatus
              }
            ]
          }
        : p
    ));

    setTaskName("");
    setTaskDesc("");
    setTaskUser("");
    setTaskStatus("Todo");
  };

  const updateTaskStatus = (taskId, status) => {
    setProjects(projects.map(p =>
      p.id === project.id
        ? {
            ...p,
            tasks: p.tasks.map(t =>
              t.id === taskId ? { ...t, status } : t
            )
          }
        : p
    ));
  };

  const deleteTask = (taskId) => {
    setProjects(projects.map(p =>
      p.id === project.id
        ? { ...p, tasks: p.tasks.filter(t => t.id !== taskId) }
        : p
    ));
  };

  /* ================= REMINDER FUNCTIONS ================= */
  const addReminder = () => {
    if (!reminderText || !reminderDate) {
      alert("Reminder date and text required");
      return;
    }

    setProjects(projects.map(p =>
      p.id === project.id
        ? {
            ...p,
            reminders: [
              ...p.reminders,
              { id: Date.now(), text: reminderText, date: reminderDate }
            ]
          }
        : p
    ));

    setReminderText("");
    setReminderDate("");
  };

  const deleteReminder = (rid) => {
    setProjects(projects.map(p =>
      p.id === project.id
        ? { ...p, reminders: p.reminders.filter(r => r.id !== rid) }
        : p
    ));
  };

  const isUpcoming = (date) => {
    const today = new Date().setHours(0, 0, 0, 0);
    return new Date(date) >= today;
  };

  /* ================= UI ================= */
  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6">

      {/* ===== PROJECT SUMMARY ===== */}
      <div className="border p-5 rounded-lg shadow space-y-2">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">{project.name}</h1>
          <button
            onClick={() => navigate(`/edit/${project.id}`)}
            className="flex items-center gap-1 bg-yellow-500 text-white px-3 py-1 rounded cursor-pointer"
          >
            <AiOutlineEdit /> Edit
          </button>
        </div>

        <p className="text-gray-600">{project.description}</p>
        <p>
          Status: <b>{project.status}</b> | Priority: <b>{project.priority}</b>
        </p>
        <p>
          Start: <b>{project.startDate}</b> | End: <b>{project.endDate}</b>
        </p>

        {/* Assignees */}
        <div className="flex gap-2 flex-wrap mt-2">
          {project.assignees?.map((a, i) => (
            <span key={i} className="bg-blue-500 text-white px-2 py-1 rounded text-sm">
              {a}
            </span>
          ))}
        </div>

        {/* Progress */}
        <ProgressBar completed={completedTasks} total={totalTasks} />
      </div>

      {/* ===== TASK SECTION ===== */}
      <div className="border p-5 rounded-lg shadow">
        <h2 className="text-lg font-semibold mb-3">
          Tasks ({totalTasks})
        </h2>

        {/* Add Task (Responsive) */}
        <div className="flex flex-col md:flex-row md:gap-2 gap-2 mb-4">
          <input
            value={taskName}
            onChange={e => setTaskName(e.target.value)}
            placeholder="Task name"
            className="border p-2 rounded flex-1 w-full"
          />
          <input
            value={taskDesc}
            onChange={e => setTaskDesc(e.target.value)}
            placeholder="Description"
            className="border p-2 rounded flex-1 w-full"
          />
          <input
            value={taskUser}
            onChange={e => setTaskUser(e.target.value)}
            placeholder="Assigned user"
            className="border p-2 rounded flex-1 w-full"
          />
          <select
            value={taskStatus}
            onChange={e => setTaskStatus(e.target.value)}
            className="border p-2 rounded w-full md:w-auto"
          >
            <option>Todo</option>
            <option>In Progress</option>
            <option>Done</option>
          </select>
          <button
            onClick={addTask}
            className="bg-blue-600 text-white rounded p-2 w-full md:w-auto cursor-pointer"
          >
            Add Task
          </button>
        </div>

        {/* Task List (Scrollable on mobile) */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] border">
            <thead className="bg-gray-100">
              <tr>
                <th className="border p-2">Name</th>
                <th className="border p-2">Description</th>
                <th className="border p-2">User</th>
                <th className="border p-2">Status</th>
                <th className="border p-2">Action</th>
              </tr>
            </thead>
            <tbody>
              {project.tasks.map(t => (
                <tr key={t.id}>
                  <td className="border p-2">{t.name}</td>
                  <td className="border p-2">{t.description}</td>
                  <td className="border p-2">{t.assignedUser}</td>
                  <td className="border p-2">
                    <select
                      value={t.status}
                      onChange={e => updateTaskStatus(t.id, e.target.value)}
                      className="border rounded p-1 w-full"
                    >
                      <option>Todo</option>
                      <option>In Progress</option>
                      <option>Done</option>
                    </select>
                  </td>
                  <td className="border p-2 text-center">
                    <AiFillDelete
                      onClick={() => deleteTask(t.id)}
                      className="text-red-600 cursor-pointer mx-auto"
                      size={18}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ===== REMINDERS ===== */}
      <div className="border p-5 rounded-lg shadow">
        <h2 className="text-lg font-semibold mb-2">Reminders</h2>

        {/* Add Reminder (Responsive) */}
        <div className="flex flex-col sm:flex-row gap-2 mb-3">
          <input
            type="date"
            value={reminderDate}
            onChange={e => setReminderDate(e.target.value)}
            className="border p-2 rounded w-full sm:w-auto"
          />
          <input
            value={reminderText}
            onChange={e => setReminderText(e.target.value)}
            placeholder="Reminder description"
            className="border p-2 rounded flex-1 w-full"
          />
          <button
            onClick={addReminder}
            className="bg-green-600 text-white px-3 py-2 rounded w-full sm:w-auto cursor-pointer"
          >
            Add
          </button>
        </div>

        <ul className="space-y-2">
          {project.reminders
            .sort((a, b) => new Date(a.date) - new Date(b.date))
            .map(r => (
              <li
                key={r.id}
                className={`flex justify-between items-center p-2 rounded ${
                  isUpcoming(r.date) ? "bg-yellow-100" : "bg-gray-100"
                }`}
              >
                <span>{r.date} — {r.text}</span>
                <AiFillDelete
                  onClick={() => deleteReminder(r.id)}
                  className="text-red-600 cursor-pointer"
                />
              </li>
            ))}
        </ul>
      </div>
    </div>
  );
}
