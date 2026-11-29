# SWE 642 - Assignment 4: Student Survey

Author: Fahim Arsad Nafis
Link: https://www.linkedin.com/in/fahim-arsad/

A full-stack app where prospective students fill out a survey about their campus visit, and anyone can view, update or delete the surveys recorded so far.

Assignment 4 rebuilds the Assignment 3 Angular frontend in React. The Spring Boot backend and the MySQL database stay the same; only the CORS setting changed so the backend accepts the React dev server.

The full write-up (architecture, database, API, validation, how each React page works, screenshots and tests) is in [docs/DOCUMENTATION.md](docs/DOCUMENTATION.md).

![Home page](docs/screenshots/01-home.png)

## Features

- Home page with links to the **Student Survey** and **List All Surveys**
- Survey form with validation and a thank-you message after submitting
- Table of all surveys
- Edit and delete any survey (full CRUD through a REST API)

## Tech stack

| Part | Technology |
|---|---|
| Frontend | React 19 (Vite), react-router-dom, Fetch API, Bootstrap 5.3 |
| Backend | Spring Boot 4.2 (Java 21), REST API with Spring Data JPA |
| Database | MySQL 8.4 (Docker) |

## Project layout

```
4/
├── backend/             Spring Boot REST API
├── frontend/            React app
├── scripts/             start, stop, test and sample-data scripts
├── docs/                documentation and screenshots
├── docker-compose.yml   MySQL database
└── README.md
```

## How to run

You need Java 21 or newer, Node.js 20.19 or newer, and Docker Desktop (running).

Run each step in its own terminal from this folder. On Windows use the `.cmd` scripts (`scripts\start-db.cmd` and so on).

```bash
scripts/start-db.sh         # 1. MySQL on port 3306
scripts/start-backend.sh    # 2. REST API on http://localhost:8080
scripts/start-frontend.sh   # 3. React app on http://localhost:5173
scripts/sample-data.sh      # 4. optional: add 3 sample surveys
```

Then open http://localhost:5173.

Or run the same thing by hand:

```bash
docker compose up -d
cd backend && ./mvnw spring-boot:run
cd frontend && npm install && npm run dev
```

To stop MySQL, run `scripts/stop-db.sh`. The data is kept for next time.

## REST API

| Method | Path | Description |
|---|---|---|
| GET | `/api/surveys` | all surveys |
| GET | `/api/surveys/{id}` | one survey |
| POST | `/api/surveys` | create a survey |
| PUT | `/api/surveys/{id}` | update a survey |
| DELETE | `/api/surveys/{id}` | delete a survey |

## Tests

```bash
scripts/run-tests.sh
```

This runs 6 backend tests (JUnit, on an in-memory H2 database) and 9 frontend tests (Vitest and React Testing Library). Neither needs MySQL running.
