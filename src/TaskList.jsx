import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addItem, deleteItem, resetItems } from "./itemSlice";

const TaskList = () => {
  const [input, setInput] = useState("");
  const items = useSelector((state) => state.items.items); // Access items from the Redux store
  const dispatch = useDispatch(); // Get the dispatch function

  const handleAdd = () => {
    if (input.trim() !== "") {
      dispatch(addItem(input)); // Dispatch addItem action
      setInput("");
    }
  };
  const handleDelete = (id) => {
    dispatch(deleteItem(id)); // Dispatch deleteItem action
  };

  const handleResetItems = () => {
    dispatch(resetItems()); // Dispatch the resetItems action
  };
  return (
    <>
      <h2>Task List</h2>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter task..."
      />
      <button onClick={handleAdd}>Add Task</button>

      <ul>
        {items.map((item, index) => (
          <li key={index}>
            {item}
            <button onClick={() => handleDelete(index)}>Delete</button>
          </li>
        ))}
      </ul>
      {items.length > 0 && (
        <button
          onClick={() => dispatch(handleResetItems())}
          className="bg-gray-500 text-white px-4 py-2"
        >
          Reset All
        </button>
      )}
    </>
  );
};

export default TaskList;
