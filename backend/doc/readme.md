# Employee Management API

A basic Spring Boot REST API for managing employee records. This project demonstrates backend CRUD operations using Spring Boot, Spring Data JPA, and an H2 database.

## Tech Stack

- **Java:** 21
- **Spring Boot:** 4.2.0
- **Build Tool:** Maven
- **Database:** H2
- **Persistence:** Spring Data JPA / Hibernate
- **API Style:** REST

## Employee Entity

The application currently manages employee records with the following attributes:

| Field | Type | Description |
|---|---|---|
| id | Long | Primary key, auto-generated |
| name | String | Employee name |
| email | String | Employee email address |
| department | String | Employee department |

The `Employee` entity uses JPA annotations for database mapping and identity generation.

## Project Structure

```text
backend/
├── src/
│   ├── main/
│   │   ├── java/
│   │   │   └── ...
│   │   └── resources/
│   │       └── application.properties
│   └── test/
├── data/                   # Local H2 database files
├── pom.xml
├── mvnw
├── mvnw.cmd
└── README.md
```

## Available Functionality

The backend currently supports basic employee CRUD operations:

- Create a new employee.
- Retrieve all employees.
- Retrieve an employee by ID.
- Update an existing employee.
- Delete an employee.

## Running Locally

Make sure Java 21 is installed.

Navigate to the backend project directory:

```powershell
cd backend
```

Start the application:

```powershell
mvn spring-boot:run
```

Alternatively, use the Maven Wrapper on Windows:

```powershell
.\mvnw.cmd spring-boot:run
```

The Spring Boot application starts on its configured port (typically `8080`).

## Build and Test

Run unit tests:

```powershell
mvn clean test
```

Build the application:

```powershell
mvn clean package
```

## Database

The application currently uses H2 as its database.

Database configuration and storage location are managed through `application.properties`.

Local database files are intended for development and are not necessarily shared through Git.

## Current Scope

This is a work-in-progress employee management backend. The current focus is implementing and understanding basic REST API operations, entity mapping, database persistence, and frontend integration.

Additional functionality and improvements will be introduced as development progresses.