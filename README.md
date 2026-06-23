# Task Management System

A unique task management system with AI-style priority suggestions, collaborative status boards, and a simple backend for local task persistence.

## Features

- Create, update, and delete tasks
- Suggest priority and category based on task description
- Manage task status through a Kanban-style workflow
- Filter tasks by priority, category, and status
- Persist tasks locally using lowdb

## Run Locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the app:
   ```bash
   npm start
   ```
3. Open `public/index.html` in a browser or use a tool like Live Server.

## Project Structure

- `src/` - Express backend and task logic
- `public/` - frontend UI assets
- `data/` - local JSON database
