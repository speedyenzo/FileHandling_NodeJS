# File Handling MINI Project

A simple command-line task manager built with **Node.js** that uses file handling to store and manage tasks locally in a JSON file.

This project demonstrates the use of Node.js filesystem operations, command-line arguments, JSON parsing, and basic CRUD operations without using any external database.

## Features

- **Add Tasks** — Add new tasks directly from the command line.
- **List Tasks** — View all saved tasks with their respective numbers.
- **Remove Tasks** — Remove tasks by specifying their name.
- **Persistent Storage** — Store tasks in a local JSON file using the Node.js File System module.
- **Simple CLI** — Interact with the application using terminal commands.

## Tech Stack

- Node.js
- JavaScript
- File System (`fs`) Module
- JSON

## Project Structure

```text
FileHandling/
├── index.js       # Main application logic
├── file.json      # Persistent task storage
└── README.md      # Project documentation
```

## Installation

### 1. Clone the Repository

```bash
git clone https://github.com/speedyenzo/FileHandling_NodeJS.git
```

### 2. Navigate to the Project Directory

```bash
cd FileHandling_NodeJS
```

### 3. Run the Application

No external dependencies are required.

Make sure Node.js is installed, then execute the commands below.

## Usage

### Add a Task

Add a new task by passing the `add` command followed by the task description.

```bash
node index.js add "Learn Node.js File Handling"
```

**Output:**

```text
Task added  Learn Node.js File Handling
```

### List All Tasks

Display all stored tasks.

```bash
node index.js list
```

**Output:**

```text
1   Learn Node.js File Handling
2   Build a REST API
3   Learn Express.js
```

### Remove a Task

Remove a task by passing the `remove` command followed by the exact task name.

```bash
node index.js remove "Build a REST API"
```

The matching task will be removed from the JSON storage.

## Data Storage

Tasks are stored locally in `file.json` in JSON format.

Example:

```json
[
  {
    "_id": 1766772000000,
    "task": "Learn Node.js File Handling"
  },
  {
    "_id": 1766772000001,
    "task": "Build a REST API"
  }
]
```

Each task contains:

| Property | Description |
|---|---|
| `_id` | Unique identifier generated using `Date.now()` |
| `task` | Description of the task |

## How It Works

### File Reading

The application reads tasks from the JSON file using `fs.readFileSync()` and converts the JSON string into a JavaScript array using `JSON.parse()`.

```javascript
const loadTask = () => {
  try {
    return JSON.parse(fs.readFileSync(filePath).toString());
  } catch (error) {
    return [];
  }
};
```

### File Writing

The task array is converted into a JSON string and saved to the file using `fs.writeFileSync()`.

```javascript
const saveTask = (tasks) => {
  fs.writeFileSync(filePath, JSON.stringify(tasks));
};
```

### Command-Line Arguments

The application uses `process.argv` to identify the command and its argument.

```javascript
const command = process.argv[2];
const argument = process.argv[3];
```

## Learning Objectives

This project was built to practice:

- Node.js File System operations
- Reading and writing files synchronously
- JSON serialization and deserialization
- Command-line argument handling
- Array methods such as `push()`, `forEach()`, and `filter()`
- Implementing basic CRUD functionality
- Local data persistence without a database

## Future Improvements

- Add task completion status
- Implement task editing
- Remove tasks using their unique IDs
- Add input validation and error handling
- Improve the CLI with interactive menus
- Support asynchronous file operations

## Author

**speedyenzo**

GitHub: [@speedyenzo](https://github.com/speedyenzo)

---

*Built with Node.js as a hands-on project to explore file handling.*
