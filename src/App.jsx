import { useState } from "react";
import TodoList from "./components/TodoList";
import "./styles/App.css";

function App() {
  const [filter, setFilter] = useState("all");

  return <TodoList filter={filter} setFilter={setFilter} />;
}

export default App;
