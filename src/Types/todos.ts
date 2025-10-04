class Todo {
  text: string;
  id: string;

  constructor(todoText: string) {
    this.text = todoText;
    this.id = crypto.randomUUID();
  }
}

export default Todo;

export type TodoContextObject = {
  items: Todo[];
  addTodo: (text:string) => void;
  removeTodo: (id: string) => void;
};
