# Command-Line To-do List

This is a simple command-line todo List built in with Typescript that supports basic functionalities (add, delete, view) through user input.

## Features

- Basic arithmetic operations:
  - **Add**: Adds a todo.
  - **Delete**: Deletes a todo.
  - **View #todoNumber**: Views a todo.
  - **View All**: Views All todos.
- Support for **comma-separated values**.
- **Help** command to guide the user on how to use the appplication.
- Command validation to ensure only valid operations are processed.

## Requirements

- Node.js (version 12.x or higher)

## Installation

To get started, clone this repository and install the necessary dependencies.

1. Clone the repository:

   ```bash
   git clone https://github.com/Moluno-xiii/cli-todo-list-ts
   cd cli-todo-list-ts
   ```

2. Install dependencies:

```bash
pnpm install
```

3. Run the application:

```bash
pnpm dev
```

### Usage

```bash
Input a command > add go to the market
Todo Added successfully!

Input a command > add vibecode a startup
Todo Added successfully!
Input a command > viewAll

ID : 1
Title : go to the market
Date added : Sat, Aug 16, 2025, 4:30 PM


ID : 2
Title : vibecode a startup
Date added : Sat, Aug 16, 2025, 4:30 PM

Input a command > Delete 1
Todo #1 Deleted successfully!
Input a command > view 2

ID : 2
Title : vibecode a startup
Date added : Sat, Aug 16, 2025, 4:30 PM

Input a command > view 1
You don't have any todos with the id #1, check your input and try again.
Input a command > help

Add : Adds a todo to your todo List
Usage : 'add go to the movies'

Delete : Deletes a todo from your todo list using the todo's unique id. It only delete's one Todo at a time.
Usage : delete 1

Help : Shows all the instructions for the application.
Usage : help

View : Views a todo from your todo list using the todo's unique id.
Usage : 'view 3'

View All : Views all the todos from your todo list
Usage : viewAll
```
