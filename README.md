# Todo App (React + TypeScript + Zustand)

A simple Todo application built with React, TypeScript, Vite and Zustand for state management.

This project was created as a practice project to better understand state management in React applications and working with TypeScript in a real-world setup.

---

## Features

- Add new todos
- Delete todos
- Mark todos as completed
- Filter todos (all / active / completed)
- Persistent and clean state management with Zustand
- Responsive UI

---

## Tech Stack

- React
- TypeScript
- Vite
- Zustand
- ESLint

---

## Project Structure
src/
├── components/ # UI components
├── selector/ # Derived state selectors
├── store/ # Zustand stores
├── types/ # TypeScript types
├── App.tsx
└── main.tsx
---

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run development server

```bash
npm run dev
```

### 3. Build for production

```bash
npm run build
```

## What I Learned

While building this project, I focused on:

Managing global state using Zustand instead of Redux
Structuring a React + TypeScript project properly
Writing reusable and clean components
Working with Vite for fast development setup

## Notes

This is a learning project, but the structure is kept close to a real-world small production app to make future scaling easier.

## License

This project is open for learning and personal use.
