import { useState } from "react";
import TaskCard from "./TaskCard";

const Column = ({ title, tasks, setTasks }) => {
  const [input, setInput] = useState("");

  const addTask = () => {
    if (!input) return;

    const newTask = {
      title: input,
      description: "New Task",
      priority: "Low",
    };

    setTasks([...tasks, newTask]);
    setInput("");
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow w-72">
      <h2 className="font-bold mb-3">{title}</h2>

      {tasks.map((task, index) => (
        <TaskCard
          key={index}
          title={task.title}
          description={task.description}
          priority={task.priority}
        >
          Assigned to: Ali
        </TaskCard>
      ))}

      <input
        type="text"
        placeholder="New Task"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        className="w-full border p-2 rounded mt-2 text-sm"
      />

      <button
        onClick={addTask}
        className="bg-sky-600 text-white w-full mt-2 py-1 rounded"
      >
        Add Task
      </button>
    </div>
  );
};

export default Column;
