import React from "react";

export default function ProjectList({ projects, tasks, onSelectProject, onClearProject }) {
  const countInProject = (pid) => tasks.filter((t) => String(t.projectId || "") === String(pid)).length;

  return (
    <div className="project-list">
      <h2>Проєкти</h2>
      <button type="button" onClick={onClearProject}>Всі проєкти</button>
      <ul>
        {projects.map((p) => (
          <li key={p.id}>
            <button type="button" onClick={() => onSelectProject(String(p.id))}>
              {p.name} ({countInProject(String(p.id))})
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}