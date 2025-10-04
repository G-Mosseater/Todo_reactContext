import TodoItem from "./TodoItem";
import styles from "./Todos.module.css";
import { useContext } from "react";
import { TodosContext } from "../store/todos-context";

const Todos: React.FC = () => {
  const todosCtx = useContext(TodosContext);
  return (
    <>
      <ul className={styles.todos}>
        {todosCtx.items.map((i) => (
          <TodoItem
            key={i.id}
            text={i.text}
            onRemoveTodo={() => todosCtx.removeTodo(i.id)}
          />
        ))}
      </ul>
    </>
  );
};
export default Todos;
