import React, { useEffect, useState } from "react";
import TaskCard from "../components/ToDo/TaskCard";
import AddTaskButton from "../components/ToDo/AddTaskButton";
import TaskFilter from "../components/ToDo/TaskFilter";
import ProgressTracker from "../components/ToDo/ProgressTracker";
import StreakTracker from "../components/ToDo/StreakTracker";

export default function ToDo() {
  const [tasks, setTasks] = useState([]);
  const [inputValue, setInputValue] = useState("");

  function addTask() {
    if (inputValue.trim() !== "") {
      // Update the tasks array by adding the new input value
      // The spread operator (...) creates a new array with all old tasks plus the new one
      setTasks([...tasks, inputValue]);
      // Clear the input field after adding the task
      setInputValue("");
    }
  }

  return (
    <div>
      <h1 className="text-white text-3xl font-bold mb-4">To-Do List</h1>
      <input
        className="text-white p-3 m-3 border-2 rounded-lg"
        type="text"
        placeholder="Add a task..."
        value={inputValue} // Bind the input's value to the inputValue state
        onChange={(e) => setInputValue(e.target.value)} // Update state on every keystroke
      />
      <button
        className="p-3 rounded-xl bg-green-300 hover:bg-green-700 font-semibold"
        onClick={addTask}
      >
        Add
      </button>

      {/* List to display the tasks */}
      <ul className="text-white list-disc pl-10 mt-4">
        {tasks.map((task, index) => (
          <li key={index} className="text-xl mb-2">
            {task}
          </li>
        ))}
      </ul>
    </div>
  );
}
