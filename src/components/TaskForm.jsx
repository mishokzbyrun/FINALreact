import React, { useState } from "react";

export default function TaskForm({ addTask, projects }) {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [description, setDescription] = useState("");
  const [tags, setTags] = useState("");
  const [priority, setPriority] = useState("low");
  const [projectId, setProjectId] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !date) return;

    const parsedTags = tags
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    const pid = projectId ? Number(projectId) : ""; 

    addTask({
      title: title.trim(),
      date,
      description: description.trim(),
      tags: parsedTags,
      priority,
      projectId: pid,
    });

    setTitle("");
    setDate("");
    setDescription("");
    setTags("");
    setPriority("low");
    setProjectId("");
  };

  return (
    <form onSubmit={handleSubmit} className="task-form">
      <input
        type="text"
        placeholder="Назва"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <input
        type="datetime-local"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        required
      />
      <textarea
        placeholder="Опис"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <input
        type="text"
        placeholder="Теги (через кому)"
        value={tags}
        onChange={(e) => setTags(e.target.value)}
      />
      <select value={priority} onChange={(e) => setPriority(e.target.value)}>
        <option value="low">Низький</option>
        <option value="medium">Середній</option>
        <option value="high">Високий</option>
      </select>
      <select value={projectId} onChange={(e) => setProjectId(e.target.value)}>
        <option value="">Без проєкту</option>
        {projects.map((p) => (
          <option key={p.id} value={String(p.id)}>
            {p.name}
          </option>
        ))}
      </select>
      <button type="submit">Додати</button>
    </form>
  );
}