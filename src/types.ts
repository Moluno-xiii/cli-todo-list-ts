interface TodoInterface {
  addTodo: (todo: string) => void;
  deleteTodo: (id: string) => void;
  viewTodo: (id: string) => void;
  viewAllTodos: () => void;
}

// type UserTodoInput = Omit<TodoType, "dateAdded">;

type TodoType = {
  id: number;
  title: string;
  dateAdded: string;
};

type CommandRecord = {
  name: string;
  description: string;
  usage: string;
};

interface CommandConfig {
  add: CommandRecord & { callback: (todoInput: string) => void };
  delete: CommandRecord & { callback: (id: string) => void };
  help: CommandRecord & { callback: () => void };
  view: CommandRecord & { callback: (id: string) => void };
  viewall: CommandRecord & { callback: () => void };
}

type Command = "help" | "add" | "delete" | "view" | "viewall";

export type { TodoInterface, TodoType, Command, CommandConfig };
