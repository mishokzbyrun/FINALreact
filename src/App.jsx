import React, { useEffect, useMemo, useState } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import SearchBar from "./components/SearchBar";
import ProjectForm from "./components/ProjectForm";
import ProjectList from "./components/ProjectList";
import "./App.css";

export default function App() {
  // --- State ---
  const [tasks, setTasks] = useState(() => JSON.parse(localStorage.getItem("tasks")) || []);
  const [projects, setProjects] = useState(() => JSON.parse(localStorage.getItem("projects")) || []);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState({
    period: "all", // all | day | week | month
    tags: [], // ["work","study"]
    priority: "", // "", "low", "medium", "high"
    projectId: "" // "" or project id as string
  });

  useEffect(() => localStorage.setItem("tasks", JSON.stringify(tasks)), [tasks]);
  useEffect(() => localStorage.setItem("projects", JSON.stringify(projects)), [projects]);

  // --- Helpers ---
  const addTask = (task) => setTasks((prev) => [...prev, { ...task, id: Date.now() }]);
  const editTask = (id, updated) => setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...updated } : t)));
  const deleteTask = (id) => setTasks((prev) => prev.filter((t) => t.id !== id));

  const addProject = (name) => setProjects((prev) => [...prev, { id: Date.now(), name }]);

  const setFilterPatch = (patch) => setFilter((f) => ({ ...f, ...patch }));

  // Date period range
  function getPeriodRange(period) {
    const now = new Date();
    const start = new Date(now);
    start.setHours(0, 0, 0, 0);
    if (period === "day") {
      const end = new Date(start);
      end.setHours(23, 59, 59, 999);
      return { start, end };
    }
    if (period === "week") {
      const end = new Date(start);
      end.setDate(end.getDate() + 7);
      end.setHours(23, 59, 59, 999);
      return { start, end };
    }
    if (period === "month") {
      const first = new Date(now.getFullYear(), now.getMonth(), 1);
      const last = new Date(now.getFullYear(), now.getMonth() + 1, 0);
      last.setHours(23, 59, 59, 999);
      return { start: first, end: last };
    }
    return null;
  }

  // --- Filtering logic ---
  const filteredTasks = useMemo(() => {
    const periodRange = filter.period !== "all" ? getPeriodRange(filter.period) : null;
    const tagsLower = filter.tags.map((t) => t.toLowerCase());
    const searchLower = search.trim().toLowerCase();

    return tasks.filter((task) => {
      let ok = true;

      // Search by title/description
      if (searchLower) {
        const inTitle = task.title?.toLowerCase().includes(searchLower);
        const inDesc = task.description?.toLowerCase().includes(searchLower);
        ok = ok && (inTitle || inDesc);
      }

      // Tags (ANY match)
      if (tagsLower.length) {
        const taskTags = (task.tags || []).map((t) => t.toLowerCase());
        const hasAny = tagsLower.some((tg) => taskTags.includes(tg));
        ok = ok && hasAny;
      }

      // Priority
      if (filter.priority) ok = ok && task.priority === filter.priority;

      // Project
      if (filter.projectId) ok = ok && String(task.projectId || "") === String(filter.projectId);

      // Period
      if (periodRange) {
        const d = new Date(task.date);
        ok = ok && d >= periodRange.start && d <= periodRange.end;
      }

      return ok;
    });
  }, [tasks, search, filter]);

  return (
    <div className="container">
      <h1>📋 Список справ</h1>

      <SearchBar
        search={search}
        setSearch={setSearch}
        filter={filter}
        setFilter={setFilterPatch}
        projects={projects}
      />

      <ProjectForm addProject={addProject} />
      <ProjectList
        projects={projects}
        tasks={tasks}
        onSelectProject={(projectId) => setFilterPatch({ projectId })}
        onClearProject={() => setFilterPatch({ projectId: "" })}
      />

      <TaskForm addTask={addTask} projects={projects} />

      <TaskList tasks={filteredTasks} editTask={editTask} deleteTask={deleteTask} projects={projects} />
    </div>
  );
}