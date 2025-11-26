import { useState } from "react";

const taskObject = {
  id: 0,
  title: "",
  description: "",
  completed: false,
};

export default function TaskForm(props) {
  const [task, setTask] = useState(taskObject);
  const { setTasks } = props;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (task.title !== "" && task.description !== "") {
      setTasks((tasks) => [...tasks, task]);
      console.log(task);
      setTask(taskObject);
    }
  };
  return (
    <form onSubmit={handleSubmit}>
      <div className="form">
        <div className="formInput">
          <label>Title :</label>
          <input
            placeholder="Insert task name"
            value={task.title}
            onChange={(e) =>
              setTask({ ...task, title: e.target.value, id: Math.random() })
            }
            type="text"
          />
        </div>
        <div className="formInput">
          <label>Description : </label>
          <textarea
            type="text"
            value={task.description}
            onChange={(e) => setTask({ ...task, description: e.target.value })}
          />
        </div>
        {/* <button type="submit" style={{ alignSelf: "flex-end" }}>
          {" "}
          Add Task
        </button> */}

        <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">
          Add Task
        </button>
      </div>
    </form>
  );
}
