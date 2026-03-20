import { useTodos } from "../context/TodoContext";
import TodoItem from "./TodoItem";
import { useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function TodoList() {
  const { todos, filter } = useTodos();

  const filteredTodos = useMemo(() => {
    switch (filter) {
      case "completed":
        return todos.filter((t) => t.completed);
      case "pending":
        return todos.filter((t) => !t.completed);
      default:
        return todos;
    }
  }, [todos, filter]);

  const completedCount = useMemo(
    () => todos.filter((t) => t.completed).length,
    [todos],
  );

  return (
    <>
      <ul>
        <AnimatePresence>
          {filteredTodos.map((todo) => (
            <motion.div
              key={todo.id}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: 50 }}
              transition={{ duration: 0.2 }}>
              <TodoItem todo={todo} />
            </motion.div>
          ))}
        </AnimatePresence>
      </ul>

      <p className="counter">
        Concluídas: {completedCount} / {todos.length}
      </p>
    </>
  );
}
