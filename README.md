# Facility Search API - Coding Challenge

## Overview

A RESTful API (built in TypeScript + Node.js) for searching and retrieving fitness facility information.  
This project is part of a coding challenge and is built with a strong focus on:

- Clean architecture
- Production-ready design
- Testability
- Simplicity and clarity in code structure
- Senior-level engineering practices

> **Note:** This README reflects the current stage of the project (initial setup).  
> API endpoints will be added and documented as they are implemented.

---

## Tech Stack

- **Node.js (LTS)**
- **TypeScript**
- Tooling:
  - `ts-node-dev` for local development with auto-reload
  - `tsc` for compilation
  - `@types/node` for Node type definitions

(Express will be added in the next development stage)

---

## Current Project Structure

```text
facility-search-api/
  ├── package.json
  ├── tsconfig.json
  ├── .gitignore
  ├── README.md
  ├── src/
  │   ├── assets/
  │   │   ├── auth.ts
  │   │   └── facilities.json
  │   └── (application code will be added here)
  └── dist/              # Compiled output (ignored by git)
```

At this stage:

- `src/assets/` contains challenge-provided data and utilities.
- Application source files (`app.ts`, `server.ts`, routes, controllers, etc.) will be introduced in subsequent steps.

---

## Scripts

### Install dependencies

```bash
    npm install
```

### Run the dev server

Runs the API in development mode using `ts-node-dev`:

```bash
    npm run dev
```

### Compile TypeScript

```bash
    npm run build
```

### Run the compiled server

```bash
    npm start
```

---

## Development Workflow

This project separates **development** from **production builds**:

### Development Mode

Uses `ts-node-dev` to run TypeScript directly:

- Automatically restarts on file changes
- Fast transpilation using `--transpile-only`
- No need to manually rebuild on each change

### Production / Build Output

The TypeScript code is compiled to `dist/`, then executed via:

```bash
    npm start
```

### Environment Variables

This project uses environment variables managed via [`dotenv`](https://www.npmjs.com/package/dotenv).

To configure the environment for local development:

1. Create a `.env` file by copying the example file:

   cp .env.example .env

2. Adjust values if needed.

The only required variable at this stage is:

```dotenv
PORT=3000
```

The `.env` file is **not committed** to version control.  
A `.env.example` file is included to document which variables are required.
