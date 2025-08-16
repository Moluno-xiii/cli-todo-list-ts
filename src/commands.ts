import { showHelp } from "./helpers";
import TodoList from "./todo";
import { CommandConfig } from "./types";

const commands = (): CommandConfig => {
  return {
    add: {
      name: "Add",
      description: "Adds a todo to your todo List",
      usage: "'add go to the movies'",
      callback: (todoInput: string) => {
        TodoList.addTodo(todoInput);
      },
    },
    delete: {
      name: "Delete",
      description:
        "Deletes a todo from your todo list using the todo's unique id. It only delete's one Todo at a time.",
      usage: "delete 1",
      callback: (id: string) => {
        TodoList.deleteTodo(id);
      },
    },
    help: {
      name: "Help",
      description: "Shows all the instructions for the application.",
      usage: "help",
      callback: showHelp,
    },

    view: {
      name: "View",
      description:
        "Views a todo from your todo list using the todo's unique id.",
      usage: "'view 3'",
      callback: (id: string) => {
        TodoList.viewTodo(id);
      },
    },
    viewall: {
      name: "View All",
      description: "Views all the todos from your todo list",
      usage: "viewAll",
      callback: () => {
        TodoList.viewAllTodos();
      },
    },
  };
};

export default commands;
