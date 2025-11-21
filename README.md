# Facility Search API - Coding Challenge

## Overview

A small RESTful API (Node.js + TypeScript + Express) for searching and retrieving fitness facility information.

---

## Tech Stack

- **Runtime:** Node.js (LTS)
- **Language:** TypeScript (ES2022, CommonJS)
- **Framework:** Express
- **Testing:** Jest, ts-jest, Supertest
- **Utilities:** dotenv

---

## Scripts

### Prerequisites

- Node.js LTS (e.g. 18+)
- npm (or your preferred package manager)

### Installation

From the project root:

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

```bash
   cp .env.example .env
```

2. Adjust values if needed.

The only required variable at this stage is:

```dotenv
PORT=3000
```

The `.env` file is **not committed** to version control.  
A `.env.example` file is included to document which variables are required.

---

## Testing

This project includes both unit and integration tests.

Run the full test suite:

```bash
npm test
```

### What is covered?

- Unit tests

  - facilitiesService (search + lookup logic)

  - authMiddleware (authentication flow + edge cases)

- Integration tests (Supertest)

  - /health

  - /facilities?query=… (with auth + validation)

  - /facilities/:id (with auth + error cases)

Tests can be found under:

tests/
unit/
integration/

---

## API Overview

This API exposes two authenticated endpoints for searching and retrieving fitness facilities.

All facility endpoints require the header:

```makefile
   Authorization: Bearer <token>
```

A mock `verifyToken()` implementation is used (provided in `src/assets/auth.ts`).

The `/health` endpoint is public.

---

## Endpoints

### GET /health

Simple health check.
Returns:

```json
{ "status": "ok" }
```

---

### GET /facilities?query=<string>

Search facilities by name.  
Returns a list of facility summaries (no amenities array).

**Query params:**

- `query` – required, minimum 2 characters

**Responses:**

- `200 OK` – array of matching facilities
- `400 Bad Request` – missing or too-short query
- `401 Unauthorized` – invalid/missing token

---

### GET /facilities/:id

Returns full facility details by ID.

**Responses:**

- `200 OK` – facility object
- `400 Bad Request` – missing/invalid ID
- `404 Not Found` – facility not found
- `401 Unauthorized` – invalid/missing token

---

## Project Structure

```text
src/
  app.ts
  server.ts
  routes/
  controllers/
  services/
  middlewares/
  utils/
  types/
  assets/
tests/
  unit/
  integration/
```

This structure separates routing, business logic, middleware, and tests for clarity and maintainability.
