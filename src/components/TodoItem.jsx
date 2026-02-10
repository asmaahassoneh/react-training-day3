import Button from "./Button";

function TodoItem({ todo, onDelete, onToggle }) {
  return (
    <li className={`todo-item ${todo.completed ? "completed" : ""}`}>
      <span>{todo.text}</span>

      <div>
        <Button variant="secondary" onClick={() => onToggle(todo.id)}>
          Toggle
        </Button>
        <Button variant="primary" onClick={() => onDelete(todo.id)}>
          Delete
        </Button>
      </div>
    </li>
  );
}

export default TodoItem;
