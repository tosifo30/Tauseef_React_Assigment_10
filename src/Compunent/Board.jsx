import { useState } from "react";
import Column from "./Column";

const Board = () => {
  const [todo, setTodo] = useState([
    { title: "Login UI", description: "Design page", priority: "High" },
  ]);

  const [progress, setProgress] = useState([
    { title: "API Work", description: "Connect backend", priority: "Medium" },
  ]);

  const [done, setDone] = useState([
    { title: "Setup", description: "Project ready", priority: "Low" },
  ]);

  return (
    <div className="flex gap-6 p-6 flex-wrap justify-center">
      <Column title="To Do" tasks={todo} setTasks={setTodo} />
      <Column title="In Progress" tasks={progress} setTasks={setProgress} />
      <Column title="Done" tasks={done} setTasks={setDone} />
    </div>
  );
};

export default Board;
