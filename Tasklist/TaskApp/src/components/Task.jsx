function Task({ task, onToggle, onDelete }) {
  const { title, description, completed } = task;

  return (
    <div
      className={`flex items-center justify-between p-4 mb-3 rounded ${
        completed ? "bg-green-100" : "bg-white"
      } shadow`}
    >
      <div>
        <h3
          className={`${
            completed
              ? "line-through text-gray-500"
              : "text-black font-semibold"
          }`}
        >
          {title}
        </h3>
        <p className="text-sm text-gray-600">{description}</p>
      </div>

      <div className="flex gap-2">
        <button
          className="text-sm text-blue-600 hover:underline"
          onClick={onToggle}
        >
          {completed ? "Undo" : "Complete"}
        </button>

        <button
          className="text-sm text-red-600 hover:underline"
          onClick={onDelete}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default Task;
