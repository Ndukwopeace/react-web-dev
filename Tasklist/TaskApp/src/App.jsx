import { useEffect, useState } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });

  // Save tasks to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);
  return (
    <div className="app-container">
      <header>
        <h1>Task Manager</h1>
      </header>
      <TaskForm tasks={tasks} setTasks={setTasks} />
      <TaskList tasks={tasks} setTasks={setTasks} />

      {/* <div>
        <div className="bg-indigo-700 m-3 p-4 border border-black"><div className="bg-indigo-700 m-3 p-4 border border-black">Box1</div></div>
        
        <div className="bg-amber-500 m-4 p-3">Box2</div>
        
        <div className="bg-blue-500 m-2 p-5">Box3</div>
      </div> */}

      {/* Vertical NavBar */}
      {/* <nav className="flex justify-around  p-4 bg-gray-100">
        {" "}
        <a href="#" className="text-2xl">LOGO</a>
        <a href="#">Home</a>
        <a href="#">About</a>
        <a href="#">Dashboard</a>
        <a href="#">Overview</a>
      </nav> */}

      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
        <div class="bg-white p-4 rounded shadow">Card 1</div>{" "}
        <div class="bg-white p-4 rounded shadow">Card 2</div>{" "}
        <div class="bg-white p-4 rounded shadow">Card 3</div>
      </div>
    </div>
  );
}
export default App;
