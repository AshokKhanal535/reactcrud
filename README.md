# reactcrud

A full-stack CRUD application with a **Spring Boot** backend (`backend/`) and a **React + Vite** frontend (`react-app/`) maintained in a single Git repository. This is not a Maven multi-module project.

## Tech Stack & Versions

- **Backend:** Java 21, Spring Boot 4.2.0, Maven, H2 Database
- **Frontend:** React 19.3.1, Vite 8.3.8, TypeScript, ESLint
- **Verified Local Runtime:** Node.js 26.13.0, npm 11.20.0 (Windows PowerShell)

## Project Structure

```
reactcrud/
├── backend/                  # Standalone Spring Boot application
│   ├── .mvn/
│   ├── data/                 # Local H2 database files
│   ├── src/
│   ├── target/               # Generated build output
│   ├── mvnw
│   ├── mvnw.cmd
│   └── pom.xml
├── react-app/                # React + Vite + TypeScript frontend
│   ├── public/
│   ├── src/
│   ├── eslint.config.js
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   ├── tsconfig.json
│   ├── tsconfig.app.json
│   ├── tsconfig.node.json
│   └── vite.config.ts
├── .gitattributes
├── .gitignore
├── HELP.md
└── README.md
```

## Prerequisites

Install the following tools on each machine where you intend to develop or run the application:

1. **Java 21** – Verify your active Java version using `java -version`.
2. **Maven** – Use an installed Maven distribution (`mvn`) or the Maven Wrapper (`mvnw` / `mvnw.cmd`) included in `backend/`.
3. **Node.js and npm** – Verify the installed versions using `node -v` and `npm -v`.

Make sure Java 21 is the active JDK when building and running the backend.

## Running Locally

### 1. Start the Backend

Open a terminal and navigate to the `backend/` directory:

```
cd C:\Users\shrey\OneDrive\Documents\reactcrud\backend
mvn spring-boot:run
```

Alternatively, on Windows, use the Maven Wrapper:

```
.\mvnw.cmd spring-boot:run
```

The H2 database files are configured under the relative path `./data/...`. When running the application from `backend/`, this path resolves relative to that directory.

### 2. Start the Frontend

Open a second terminal and navigate to `react-app/`:

```
cd C:\Users\shrey\OneDrive\Documents\reactcrud\react-app
npm install
npm run dev
```

The Vite development server typically starts at:

`http://localhost:5173`

Open the URL in your browser to access the frontend.

## Other Useful Commands

### Backend (`backend/`)

Run tests:

```
mvn clean test
```

Build the application:

```
mvn clean package
```

### Frontend (`react-app/`)

Build the frontend for production:

```
npm run build
```

Run ESLint:

```
npm run lint
```

## Multi-Machine Development Notes

- Install Java 21, Node.js, and npm on every development machine (desktop, laptop, or Mac).
- The `target/`, `data/`, `node_modules/`, and `dist/` directories are excluded from Git through `.gitignore`.
- After cloning the repository on a new machine, run `npm install` inside `react-app/` to install frontend dependencies.
- Use the Maven Wrapper (`mvnw` or `mvnw.cmd`) to maintain consistent Maven build behavior across machines.
- Be mindful of OneDrive synchronization and IDE file locks when building, cleaning, or switching Git branches in the project directory.

## Notes

- The backend and frontend are independently managed applications within the same repository.
- Backend dependencies are managed through Maven.
- Frontend dependencies are managed through npm.
- The frontend and backend must both be running locally for the full-stack application to work.

### **A few technical notes**

1. **Spring Boot version:** I've retained 4.2.0 as supplied. Make sure this matches the actual version in `backend/pom.xml`.
2. **Maven Wrapper:** Prefer `.\mvnw.cmd` on Windows. This avoids depending on a separately installed Maven version.
3. **Database files:** Excluding `data/` means local database contents won't travel with Git. That's generally sensible for a development project.
4. **Hardcoded path:** Eventually, consider replacing `C:\Users\shrey\OneDrive\Documents\reactcrud` with a generic project-relative navigation example if this README is intended for GitHub.

