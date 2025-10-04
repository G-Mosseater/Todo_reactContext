import React, { useState } from "react";
import Todo from "../Types/todos";
import { TodoContextObject } from "../Types/todos";

type Props = {
  children: React.ReactNode;
};
export const TodosContext = React.createContext<TodoContextObject>({
  items: [],
  addTodo: () => {},
  removeTodo: (id: string) => {},
});

const TodosContextProvider: React.FC<Props> = (props) => {
  const [todos, setTodos] = useState<Todo[]>([]);

  const addTodoHandler = (text: string) => {
    const newTodo = new Todo(text);
    setTodos((prevState) => {
      return prevState.concat(newTodo); //or use spread operator [...prevState, newTodo]
    });
  };

  const removeTodoHandler = (todoId: string) => {
    setTodos((prevTodos) => {
      return prevTodos.filter((todo) => todo.id !== todoId);
    });
  };

  const contextValue: TodoContextObject = {
    items: todos,
    addTodo: addTodoHandler,
    removeTodo: removeTodoHandler,
  };

  return (
    <>
      <TodosContext.Provider value={contextValue}>
        {props.children}
      </TodosContext.Provider>
    </>
  );
};

export default TodosContextProvider;
