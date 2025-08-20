import React, { useState } from "react";

export default function ProjectForm({ addProject }) {
  const [name, setName] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    addProject(name);
    setName("");
  };
  return (
    <form onSubmit={handleSubmit} className="project-form">
      <input type="text" placeholder="Назва проєкту" value={name} onChange={(e) => setName(e.target.value)} />
      <button type="submit">Додати проєкт</button>
    </form>
  );
}
