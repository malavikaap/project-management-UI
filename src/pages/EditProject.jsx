import React, { useContext, useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ProjectContext } from "../context/ProjectContext";
import Select from "react-select";

export default function EditProject() {
    const { id } = useParams();
    const { projects, setProjects } = useContext(ProjectContext);
    const navigate = useNavigate();

    const project = projects.find(p => String(p.id) === String(id));

    const teamOptions = [
        { value: "Alice", label: "Alice" },
        { value: "Bob", label: "Bob" },
        { value: "Charlie", label: "Charlie" },
        { value: "David", label: "David" },
        { value: "Eva", label: "Eva" },
    ];

    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [status, setStatus] = useState("");
    const [priority, setPriority] = useState("");
    const [assignees, setAssignees] = useState([]);
    const [projectManager, setProjectManager] = useState(null);

    useEffect(() => {
        if (project) {
            setName(project.name);
            setDescription(project.description);
            setStartDate(project.startDate);
            setEndDate(project.endDate);
            setStatus(project.status);
            setPriority(project.priority);
            setAssignees(project.assignees.map(a => ({ value: a, label: a })));
            setProjectManager({ value: project.projectManager, label: project.projectManager });
        }
    }, [project]);

    if (!project) return <p className="p-6">Project not found</p>;

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!name) return alert("Project name required");
        if (!startDate || !endDate) return alert("Start and end dates required");
        if (new Date(endDate) <= new Date(startDate)) return alert("End date must be after start date");
        if (!projectManager) return alert("Select a project manager");
        if (assignees.length === 0) return alert("Select at least one assignee");

        const updatedProjects = projects.map(p =>
            p.id === project.id
                ? {
                    ...p,
                    name,
                    description,
                    startDate,
                    endDate,
                    status,
                    priority,
                    projectManager: projectManager.value,
                    assignees: assignees.map(a => a.value),
                }
                : p
        );

        setProjects(updatedProjects);
        navigate(`/project/${project.id}`);
    };

    return (
        <div className="p-6 max-w-xl mx-auto">
            <h1 className="text-2xl font-bold mb-4">Edit your Project</h1>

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
                <input
                    type="date"
                    className="border p-2 w-full"
                    value={startDate}
                    onChange={e => setStartDate(e.target.value)}
                />
                <input
                    type="date"
                    className="border p-2 w-full"
                    value={endDate}
                    onChange={e => setEndDate(e.target.value)}
                />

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

                <select className="border p-2 w-full" value={status} onChange={e => setStatus(e.target.value)}>
                    <option>Planned</option>
                    <option>In Progress</option>
                    <option>Completed</option>
                    <option>On Hold</option>
                </select>

                <select className="border p-2 w-full" value={priority} onChange={e => setPriority(e.target.value)}>
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                </select>

                <button className="bg-blue-600 text-white px-4 py-2 rounded w-full cursor-pointer">Save Changes</button>
            </form>
        </div>
    );
}
