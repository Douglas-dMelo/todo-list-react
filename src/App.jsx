import { TodoProvider } from "./context/TodoContext";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";
import Filter from "./components/Filter";
import "./styles.css";

export default function App() {
  return (
    <TodoProvider>
      <div className="container">
        <h1>✨ Todo List</h1>
        <TodoInput />
        <Filter />
        <TodoList />
      </div>
    </TodoProvider>
  );
}
