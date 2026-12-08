# Task Manager CLI

A command-line task manager built with TypeScript and Node.js. Tasks are stored in a local JSON file.

## Features
- Add, list, complete, and delete tasks
- Strongly typed with TypeScript (`strict` mode)
- Persistent storage using a JSON file
- AI agent mode: manage tasks in natural language using Gemini function calling

## Tech Stack
TypeScript, Node.js, tsx

## Setup
```bash
git clone https://github.com/AditiShikotara/task-manager-cli.git
cd task-manager-cli
npm install
```

## Usage
```bash
npm run dev add "Buy milk"
npm run dev list
npm run dev done 1
npm run dev delete 1
```

## Project Structure
- `src/types.ts`: Task and Status types
- `src/storage.ts`: read/write tasks from JSON file
- `src/taskService.ts`: add, list, done, delete logic
- `src/index.ts`: CLI entry point

## What I learned
- Interfaces, union types, and type narrowing
- Typed function parameters and return values
- Modules and file handling in Node.js