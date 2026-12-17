# Employee Management Frontend

A React-based frontend application that consumes the Employee Management REST API built with Spring Boot.

The application retrieves employee data from the backend and provides a basic interface for employee CRUD operations.

## Tech Stack

- **React:** 19.3.1
- **Vite:** 8.3.8
- **Language:** TypeScript
- **Linting:** ESLint
- **Package Manager:** npm

## Application Overview

The frontend communicates with the Spring Boot backend through REST API calls.

The application currently works with employee records containing:

| Field | Description |
|---|---|
| id | Employee ID |
| name | Employee name |
| email | Employee email address |
| department | Employee department |

## Available Functionality

The frontend is designed to support the following employee operations:

- Display the list of employees retrieved from the backend.
- Add a new employee.
- View employee details.
- Update employee information.
- Delete an employee.

## Project Structure

```text
react-app/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
├── package-lock.json
├── vite.config.ts
├── tsconfig.json
├── eslint.config.js
└── README.md
```

## Prerequisites

- Node.js
- npm
- Running instance of the Employee Management backend

## Running Locally

Navigate to the frontend project directory:

```powershell
cd react-app
```

Install dependencies:

```powershell
npm install
```

Start the Vite development server:

```powershell
npm run dev
```

The frontend is typically available at:

`http://localhost:5173`

## Available Commands

Run the development server:

```powershell
npm run dev
```

Build for production:

```powershell
npm run build
```

Run ESLint:

```powershell
npm run lint
```

## Backend Integration

The frontend consumes REST endpoints exposed by the Spring Boot backend.

The backend must be running for API-dependent functionality to work.

- **Backend:** Spring Boot REST API
- **Default backend port:** `8080`
- **Frontend development port:** `5173`

The frontend and backend are maintained as separate applications and can be started independently.

## Current Scope

This is a work-in-progress React application focused on learning and implementing frontend integration with a Spring Boot REST API.

The current focus is employee data retrieval, basic CRUD operations, React components, TypeScript, and REST API communication.