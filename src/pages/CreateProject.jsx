import { useContext, useState } from "react";
import { ProjectContext } from "../context/ProjectContext";
import { useNavigate } from "react-router-dom";
import Select from "react-select";
import { AiFillDelete } from "react-icons/ai";

function CreateProject() {
  const { projects, setProjects } = useContext(ProjectContext);
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [status, setStatus] = useState(null);
  const [priority, setPriority] = useState(null);
  const [assignees, setAssignees] = useState([]);
  const [projectManager, setProjectManager] = useState(null);
  const [reminders, setReminders] = useState([]);
  const [reminderText, setReminderText] = useState("");
  const [reminderDate, setReminderDate] = useState("");

  const teamOptions = [
    { value: "Alice", label: "Alice" },
    { value: "Bob", label: "Bob" },
    { value: "Charlie", label: "Charlie" },
    { value: "David", label: "David" },
    { value: "Eva", label: "Eva" },
  ];

  const statusOptions = [
    { value: "Planned", label: "Planned" },
    { value: "In Progress", label: "In Progress" },
    { value: "Completed", label: "Completed" },
    { value: "On Hold", label: "On Hold" },
  ];

  const priorityOptions = [
    { value: "Low", label: "Low" },
    { value: "Medium", label: "Medium" },
    { value: "High", label: "High" },
  ];

  // Add a reminder
  const addReminder = () => {
    if (!reminderText || !reminderDate) return;
    setReminders([
      ...reminders,
      { id: Date.now(), text: reminderText, date: reminderDate }
    ]);
    setReminderText("");
    setReminderDate("");
  };

  // Delete reminder
  const deleteReminder = (id) => {
    setReminders(reminders.filter(r => r.id !== id));
  };

  // Submit form
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim()) return alert("Project name required");
    if (!startDate) return alert("Start date required");
    if (!endDate) return alert("End date required");
    if (new Date(endDate) <= new Date(startDate))
      return alert("End date must be after start date");
    if (!projectManager) return alert("Select a Project Manager");
    if (assignees.length === 0) return alert("Select at least one assignee");
    if (!status) return alert("Select project status");
    if (!priority) return alert("Select project priority");

    setProjects([
      ...projects,
      {
        id: Date.now(),
        name,
        description,
        startDate,
        endDate,
        projectManager: projectManager.value,
        assignees: assignees.map(a => a.value),
        status: status.value,
        priority: priority.value,
        tasks: [],
        reminders: reminders.sort((a, b) => new Date(a.date) - new Date(b.date))
      }
    ]);

    navigate("/");
  };

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Create Project</h1>

      <form onSubmit={handleSubmit} className="space-y-3">

        <input
          className="border p-2 w-full"
          placeholder="Project Name"
          value={name}
          onChange={e => setName(e.target.value)}
        />

        <textarea
          className="border p-2 w-full"
          placeholder="Description"
          value={description}
          onChange={e => setDescription(e.target.value)}
        />

        <div className="flex flex-col">
          <label className="text-sm text-gray-600 mb-1">Start Date</label>
          <input
            type="date"
            className="border p-2 w-full"
            value={startDate}
            onChange={e => setStartDate(e.target.value)}
          />
        </div>

        <div className="flex flex-col">
          <label className="text-sm text-gray-600 mb-1">End Date</label>
          <input
            type="date"
            className="border p-2 w-full"
            value={endDate}
            onChange={e => setEndDate(e.target.value)}
          />
        </div>

        <Select
          options={teamOptions}
          placeholder="Select Project Manager"
          value={projectManager}
          onChange={setProjectManager}
        />

        <Select
          options={teamOptions}
          isMulti
          placeholder="Select Assignees"
          value={assignees}
          onChange={setAssignees}
        />

        <Select
          options={statusOptions}
          placeholder="Select Status"
          value={status}
          onChange={setStatus}
        />

        <Select
          options={priorityOptions}
          placeholder="Select Priority"
          value={priority}
          onChange={setPriority}
        />

        <div className="border p-3">
          <h3 className="font-semibold mb-1">Reminders</h3>
          <input
            type="date"
            className="border p-1 w-full"
            value={reminderDate}
            onChange={e => setReminderDate(e.target.value)}
          />
          <input
            className="border p-1 w-full mt-1"
            placeholder="Reminder text"
            value={reminderText}
            onChange={e => setReminderText(e.target.value)}
          />
          <button
            type="button"
            onClick={addReminder}
            className="mt-2 bg-green-600 text-white px-3 py-1 rounded cursor-pointer"
          >
            Add
          </button>

          {reminders.length > 0 && (
            <ul className="mt-2 list-disc list-inside">
              {reminders
                .sort((a, b) => new Date(a.date) - new Date(b.date))
                .map(r => (
                  <li key={r.id} className="flex justify-between items-center">
                    <span>{r.date}: {r.text}</span>
                    <AiFillDelete
                      className="text-red-600 cursor-pointer ml-2"
                      onClick={() => deleteReminder(r.id)}
                      size={20}
                    />
                  </li>
                ))}
            </ul>
          )}
        </div>

        <button className="bg-blue-600 text-white px-4 py-2 rounded cursor-pointer w-full">
          Save Project
        </button>

      </form>
    </div>
  );
}

export default CreateProject;
