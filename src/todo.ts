import { ISOToString } from "./helpers";
import { TodoInterface, TodoType } from "./types";

class Todo implements TodoInterface {
  #todos: Array<TodoType> = [];

  constructor() {}

  addTodo(title: string): void {
    if (!title.length) {
      throw new Error("Invalid title.");
    }
    const newTodo: TodoType = {
      title,
      dateAdded: new Date().toISOString(),
      id: this.#todos.length + 1,
    };
    this.#todos.push(newTodo);
    console.log(`Todo Added successfully!`);
  }

  deleteTodo(id: string): void {
    if (!this.doesTodoExist(id)) {
      throw new Error(
        `You don't have any todos with the id #${id}, check your input and try again.`
      );
    }
    this.#todos = this.#todos.filter((todo) => todo.id !== Number(id));
    console.log(`Todo #${id} Deleted successfully!`);
  }

  viewTodo(id: string): void {
    if (!this.doesTodoExist(id)) {
      throw new Error(
        `You don't have any todos with the id #${id}, check your input and try again.`
      );
    }
    const todo = this.#todos.find((todo) => todo.id === Number(id))!;
    this.logTodo(todo);
  }

  viewAllTodos(): void {
    if (!this.#todos.length) {
      return console.log("You don't have any todos yet.");
    }
    this.#todos.forEach((todo) => this.logTodo(todo));
  }

  private doesTodoExist(id: string): boolean {
    return this.#todos.some((todos) => todos.id === Number(id));
  }

  private logTodo(todo: TodoType): void {
    console.log(
      `\nID : ${todo.id}\nTitle : ${todo.title}\nDate added : ${ISOToString(
        todo.dateAdded
      )}\n`
    );
  }
}

const TodoList = new Todo();
export default TodoList;
