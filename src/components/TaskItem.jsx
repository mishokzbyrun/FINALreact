import React, { useState } from "react";

export default function TaskItem({ task, editTask, deleteTask, projects }) {
  const [isEditing, setIsEditing] = useState(false);
  const [updated, setUpdated] = useState(task);

  const saveEdit = () => {
    editTask(task.id, updated);
    setIsEditing(false);
  }

  const projectName = projects.find((p) => String(p.id) === String(task.projectId))?.name;


  return (
    <>
      <div className="task-item">
        <h3>{task.title}</h3>
        <p>{task.description}</p>
        <small>{task.date}</small>
      </div>
    </>
  );
};

