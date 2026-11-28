# SWE 642 - Assignment 3: Student Survey

Author: Fahim Arsad Nafis
Link: https://www.linkedin.com/in/fahim-arsad/

A full-stack app where prospective students fill out a survey about their campus visit, and anyone can view, update or delete the surveys recorded so far.

## Tech stack

| Part | Technology |
|---|---|
| Frontend | Angular 21 |
| Backend | Spring Boot 4.2 (Java 21), REST API with Spring Data JPA |
| Database | MySQL 8.4 (Docker) |

## Project layout

```
3/
├── backend/             Spring Boot REST API
├── frontend/            Angular app
├── docker-compose.yml   MySQL database
└── README.md
```

## How to run

You need Java 21 or newer, Node.js 20 or newer, and Docker Desktop.

### 1. Database

```bash
docker compose up -d
```

### 2. Backend

```bash
cd backend
./mvnw spring-boot:run
```

### 3. Frontend

```bash
cd frontend
npm install
npm start
```

Then open http://localhost:4200.
