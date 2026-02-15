import { useState } from "react";
import TodoItem from "./TodoItem";
import Button from "./Button";

function TodoList({ filter, setFilter }) {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");

  function addTodo() {
    if (!input.trim()) return;

    setTodos((prev) => [
      ...prev,
      { id: Date.now(), text: input.trim(), completed: false },
    ]);
    setInput("");
  }

  function deleteTodo(id) {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
  }

  function toggleTodo(id) {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  }

  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  return (
    <div className="todo-container">
      <h2>Day 3 React Training</h2>

      <div>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="New task..."
        />
        <Button onClick={addTodo}>Add</Button>
      </div>

      <div className="filter-buttons">
        <Button variant="secondary" onClick={() => setFilter("all")}>
          All
        </Button>
        <Button variant="secondary" onClick={() => setFilter("active")}>
          Active
        </Button>
        <Button variant="secondary" onClick={() => setFilter("completed")}>
          Completed
        </Button>
      </div>

      <ul>
        {filteredTodos.length === 0 ? (
          <li style={{ textAlign: "center", color: "#888" }}>
            {filter === "all" && "No tasks yet"}
            {filter === "active" && "No active tasks"}
            {filter === "completed" && "No completed tasks"}
          </li>
        ) : (
          filteredTodos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onDelete={deleteTodo}
              onToggle={toggleTodo}
            />
          ))
        )}
      </ul>
    </div>
  );
}

export default TodoList;
