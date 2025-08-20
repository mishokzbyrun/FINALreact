import React from "react";
import TaskItem from "./TaskItem";

export default function TaskList({ tasks, editTask, deleteTask, projects }) {
    console.log(tasks)
  return (
  
    <div>
      {tasks.length ? (
        tasks.map((task) => (
          <TaskItem key={task.id} task={task} editTask={editTask} deleteTask={deleteTask} projects={projects} />
        ))
      ) : (
        <p>Справ немає</p>
      )}
    </div>
  );
}