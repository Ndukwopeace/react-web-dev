function Task({ task, onToggle, onDelete }) {
  return (
    <div className={`task ${task.completed ? "completed" : ""}`}>
      <h3 className={task.completed ? "completed-text" : ""}>{task.title}</h3>

      <p className={task.completed ? "completed-text" : ""}>
        {task.description}
      </p>

      <div className="actions">
        <button className="toggle" onClick={onToggle}>
          {task.completed ? "Undo" : "Mark Complete"}
        </button>

        <button className="delete" onClick={onDelete}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default Task;
