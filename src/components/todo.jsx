import { useState } from "react";
//to create a default function todo list we have used this 
export default function Todo() {
  
  const [task, setTask] = useState("");
  
  
  const [tasks, setTasks] = useState([]);
  
  
  const [search, setSearch] = useState("");

  
  const handleAddTask = () => {
    if (!task.trim()) return; 

    const newTask = {
      id: Date.now(),
      title: task,
    };

    setTasks([...tasks, newTask]);
    setTask(""); 
  };
  

 
  const handleDelete = (id) => {
    const updatedTasks = tasks.filter((item) => item.id !== id);
    setTasks(updatedTasks);
  };

 
  const filteredTasks = tasks.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      
      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Search Task"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      
      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Enter Task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <button onClick={handleAddTask}>Add Task</button>
      </div>

      
      {tasks.length === 0 && <p>No Tasks Available</p>}

      
      <div>
        {filteredTasks.map((item) => (
          <div key={item.id} style={{ display: "flex", gap: "10px", marginBottom: "5px" }}>
            <span>{item.title}</span>
            <button onClick={() => handleDelete(item.id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}