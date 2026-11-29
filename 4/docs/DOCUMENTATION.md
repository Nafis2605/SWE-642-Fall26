# Student Survey - Project Documentation

SWE 642, Assignment 3
Author: Fahim Arsad Nafis ([LinkedIn](https://www.linkedin.com/in/fahim-arsad/))

## Contents

1. [Overview](#1-overview)
2. [Tech stack](#2-tech-stack)
3. [Architecture](#3-architecture)
4. [Project structure](#4-project-structure)
5. [Database](#5-database)
6. [REST API](#6-rest-api)
7. [Validation rules](#7-validation-rules)
8. [Frontend pages and features](#8-frontend-pages-and-features)
9. [Setup and running](#9-setup-and-running)
10. [Testing](#10-testing)
11. [Development history](#11-development-history)
12. [Troubleshooting](#12-troubleshooting)

---

## 1. Overview

This app lets prospective students fill out a survey about their visit to the GMU Computer Science department. Anyone can then see all the surveys, change one, or delete one.

The assignment asked for four things. This is where each one lives:

| Requirement | Where it is |
|---|---|
| Welcome home page with links to the Student Survey and List All Surveys | `frontend/src/app/pages/home` |
| Survey form that shows an acknowledgement after Submit, saved through a REST call that uses JPA | `frontend/src/app/pages/survey-form`, `POST /api/surveys`, `SurveyRepository` |
| List all surveys | `frontend/src/app/pages/survey-list`, `GET /api/surveys` |
| Update and delete a survey (full CRUD) | Edit and Delete buttons on the list, `PUT` and `DELETE /api/surveys/{id}` |

The form has the fields from the revised survey:
- **Text boxes (all required):** first name, last name, street address, city, state, zip, telephone number, e-mail and date of survey.
- **Checkboxes:** what they liked most (students, location, campus, atmosphere, dorm rooms, sports).
- **Radio buttons:** how they became interested (friends, television, internet, other).
- **Dropdown:** how likely they are to recommend the school (Very Likely, Likely, Unlikely).
- **Text area:** additional comments.
- **Buttons:** Submit and Cancel.

## 2. Tech stack

| Part | Technology | Version |
|---|---|---|
| Frontend | Angular (standalone components, reactive forms, signals) | 21.2 (LTS) |
| Styling | Bootstrap CSS, plus the GMU green and gold styles from Assignment 2 | 5.3 |
| Backend | Spring Boot (Web MVC, Data JPA, Validation) | 4.2.0 |
| Language | Java | 21 |
| ORM | Hibernate, through Spring Data JPA | 7 |
| Database | MySQL, running in Docker | 8.4 |
| Build tools | Maven wrapper (`mvnw`), npm | |
| Tests | JUnit 5 + MockMvc + H2 (backend), Vitest (frontend) | |

## 3. Architecture

```mermaid
flowchart LR
    B["Browser<br/>Angular app<br/>localhost:4200"] -- "HTTP + JSON<br/>/api/surveys" --> C
    subgraph S["Spring Boot - localhost:8080"]
        C["SurveyController<br/>REST endpoints"] --> SV["SurveyService<br/>CRUD logic"]
        SV --> R["SurveyRepository<br/>Spring Data JPA"]
    end
    R -- "JDBC (Hibernate)" --> DB[("MySQL 8.4<br/>Docker, port 3306")]
```

There are three separate parts:

- **Frontend:** an Angular app that runs on port 4200. It only talks to the backend through HTTP.
- **Backend:** a Spring Boot app on port 8080. It's split into layers:
  - the **controller** handles HTTP;
  - the **service** has the logic;
  - the **repository** talks to the database.
- **Database:** MySQL in a Docker container on port 3306. Hibernate creates the tables from the `Survey` class.

**Example: what happens when a student clicks Submit**

1. The Angular form checks every field. If something is wrong, it shows the message and stops.
2. `SurveyService.create()` in Angular sends `POST /api/surveys` with the survey as JSON.
3. `SurveyController.create()` receives it. `@Valid` checks the same rules again on the server.
4. `SurveyService.create()` on the backend calls `SurveyRepository.save()`. Hibernate inserts one row into `surveys` and one row per ticked checkbox into `survey_liked_most`.
5. The controller returns `201 Created` with the saved survey, including its new `id`.
6. The form is replaced with the thank-you message, which shows the survey number.

Because the frontend and backend run on different ports, the browser treats calls between them as cross-origin. `CorsConfig` allows requests from `http://localhost:4200`.

## 4. Project structure

```
3/
├── backend/                         Spring Boot REST API
│   ├── pom.xml                      dependencies (Web MVC, Data JPA, Validation, MySQL, H2 for tests)
│   └── src/
│       ├── main/java/edu/gmu/swe642/survey/
│       │   ├── SurveyApplication.java       starts the app
│       │   ├── model/                       Survey entity, InterestSource and Recommendation enums
│       │   ├── repository/                  SurveyRepository (extends JpaRepository)
│       │   ├── service/                     SurveyService (create, find, update, delete)
│       │   ├── controller/                  SurveyController (the five REST endpoints)
│       │   ├── exception/                   SurveyNotFoundException, GlobalExceptionHandler
│       │   └── config/                      CorsConfig
│       ├── main/resources/application.properties   MySQL connection and JPA settings
│       └── test/                            JUnit tests, H2 settings for tests
├── frontend/                        Angular app
│   └── src/
│       ├── styles.css               GMU colours and shared styles
│       └── app/
│           ├── app.routes.ts        page routes
│           ├── app.config.ts        router and HttpClient setup
│           ├── layout/              navbar and footer
│           ├── pages/               home, survey-form, survey-list
│           ├── services/            SurveyService (HTTP calls), error helper, NoticeService
│           └── models/              Survey type and the form options
├── scripts/                         start / stop / test scripts (.sh and .cmd) and sample data
├── docs/                            this file and the screenshots
├── docker-compose.yml               MySQL container
└── README.md
```

Every source file starts with a short comment that gives the author (Fahim Arsad Nafis) and says in a sentence or two what the file does.

## 5. Database

Hibernate creates the tables on startup (`spring.jpa.hibernate.ddl-auto=update`), so there's no SQL script to run.

**`surveys`**: one row per survey

| Column | Type | Notes |
|---|---|---|
| `id` | bigint, auto increment | primary key |
| `first_name`, `last_name` | varchar(255) | required |
| `street_address`, `city` | varchar(255) | required |
| `state` | varchar(2) | required, e.g. `VA` |
| `zip` | varchar(10) | required |
| `telephone` | varchar(20) | required |
| `email` | varchar(255) | required |
| `survey_date` | date | required |
| `interest_source` | enum | `FRIENDS`, `TELEVISION`, `INTERNET`, `OTHER` (radio buttons) |
| `recommendation` | enum | `VERY_LIKELY`, `LIKELY`, `UNLIKELY` (dropdown) |
| `comments` | varchar(2000) | optional |
| `created_at` | datetime | set automatically when the survey is first saved |

**`survey_liked_most`**: one row per ticked checkbox

| Column | Type | Notes |
|---|---|---|
| `survey_id` | bigint | points to `surveys.id` |
| `option_name` | varchar(255) | e.g. `campus` |

A student can tick more than one checkbox, so the answers can't fit in a single column. In `Survey.java` the field is a `Set<String>` marked with `@ElementCollection`, and JPA keeps those values in this second table. The enums are stored as text (`@Enumerated(EnumType.STRING)`), so the database shows `VERY_LIKELY` instead of a number.

## 6. REST API

Base URL: `http://localhost:8080/api/surveys`

| Method | Path | Request body | Success | Errors |
|---|---|---|---|---|
| GET | `/api/surveys` | - | `200` list of surveys (sorted by id) | - |
| GET | `/api/surveys/{id}` | - | `200` one survey | `404` |
| POST | `/api/surveys` | survey JSON | `201` saved survey, `Location` header | `400` |
| PUT | `/api/surveys/{id}` | survey JSON | `200` updated survey | `400`, `404` |
| DELETE | `/api/surveys/{id}` | - | `204` no content | `404` |

**Example request** (`POST /api/surveys`)

```json
{
  "firstName": "Emily",
  "lastName": "Carter",
  "streetAddress": "4400 University Dr",
  "city": "Fairfax",
  "state": "VA",
  "zip": "22030",
  "telephone": "703-555-0142",
  "email": "emily.carter@example.com",
  "surveyDate": "2026-11-20",
  "likedMost": ["students", "campus", "atmosphere"],
  "interestSource": "FRIENDS",
  "recommendation": "VERY_LIKELY",
  "comments": "The campus tour was great and the students were really friendly."
}
```

**Response** (`201 Created`, `Location: /api/surveys/1`): the same fields, plus `"id": 1` and `"createdAt": "2026-11-29T00:06:41.12"`.

**Error responses**

| Case | Status | Body |
|---|---|---|
| A field breaks a validation rule | 400 | `{"message": "Validation failed", "errors": {"zip": "Zip must be 5 digits, like 22030", "email": "Email is not valid"}}` |
| The JSON can't be read (bad date, unknown enum value) | 400 | `{"message": "Malformed request"}` |
| No survey with that id | 404 | `{"message": "Survey 99 not found"}` |

`GlobalExceptionHandler` builds these, so every error comes back in the same shape and the frontend can show the message directly.

Some details:
- `POST` ignores any `id` sent by the client, so it always creates a new survey.
- `PUT` replaces every field but keeps the original `createdAt`.

## 7. Validation rules

The same rules are checked twice: in the browser for quick feedback, and on the server so the API is safe even when it's called directly (for example with curl).

| Field | Rule | Message |
|---|---|---|
| First name, last name, street address, city | not blank | "First name is required", ... |
| State | 2 letters | "State must be 2 letters, like VA" |
| Zip | 5 digits, or 5+4 (`22030-1234`) | "Zip must be 5 digits, like 22030" |
| Telephone | `###-###-####` | "Telephone must look like 703-555-1234" |
| E-mail | valid e-mail address | "Email is not valid" |
| Date of survey | required | "Survey date is required" |
| Checkboxes, radio, dropdown, comments | optional | - |

Only the text boxes are marked as required in the assignment, so the other questions are optional. The form converts the state to upper case before sending it, so `va` is saved as `VA`.

- **Backend:** annotations on `Survey.java` (`@NotBlank`, `@Pattern`, `@Email`, `@NotNull`).
- **Frontend:** `Validators` in `survey-form.ts`.

## 8. Frontend pages and features

| Route | Page | Component |
|---|---|---|
| `/` | Home | `pages/home` |
| `/survey` | Student Survey form | `pages/survey-form` |
| `/surveys` | List All Surveys | `pages/survey-list` |
| `/surveys/:id/edit` | Edit a survey (same form) | `pages/survey-form` |
| anything else | redirects to home | |

The form and list pages are lazy loaded, so the first page loads less code.

The navbar and footer are on every page:
- The navbar highlights the current page and turns into a menu button on phones.
- The footer shows the author name with a LinkedIn link.

### Home page

A short welcome and two cards: **Take the survey** and **View all surveys**.

![Home page](screenshots/01-home.png)

### Student survey (create)

The form is an Angular reactive form. The checkboxes, radio buttons and dropdown options come from lists in `models/survey.ts`, so the HTML doesn't repeat them six times.

![Survey form](screenshots/02-survey-form.png)

**Submitting with errors:**
- Every required field that's missing or wrong turns red, with its message under it.
- The page scrolls to the first problem.
- Nothing is sent to the server.

![Validation messages](screenshots/03-validation.png)

When everything is valid, Submit sends the survey to the API. When it's saved, the form is replaced by an acknowledgement with the student's name, the date and the survey number. From there the student can take another survey, view all surveys or go home.

If the backend can't be reached, or it rejects the data, an error message shows above the buttons and the typed values stay in the form. **Cancel** goes back to the home page.

![Acknowledgement](screenshots/04-acknowledgement.png)

### List all surveys (read)

The list page calls `GET /api/surveys` and shows a table with:
- the survey number, name and e-mail;
- the survey date;
- what they liked most;
- how they heard about the school;
- their recommendation.

Values like `VERY_LIKELY` are shown as "Very Likely". The page also handles:
- **no surveys:** a message plus a link to the form;
- **backend down:** an error with a **Try again** button.

![All surveys](screenshots/05-survey-list.png)

### Edit a survey (update)

**Edit** opens `/surveys/{id}/edit`. This is the same form component.
- It sees the id in the URL and loads that survey with `GET /api/surveys/{id}`.
- It fills in every field, including the ticked checkboxes, the radio button and the dropdown.
- The button changes to **Save Changes**, and saving sends `PUT /api/surveys/{id}`.
- If the id doesn't exist, the page says "Survey N not found" with a link back to the list.

![Edit survey](screenshots/06-edit-survey.png)

After saving, the app goes back to the list. The list loads again, so it shows the new values, and a message confirms the update. **Cancel** goes back to the list without saving.

![Survey updated](screenshots/07-updated.png)

### Delete a survey (delete)

**Delete** asks the browser's confirmation dialog first: "Delete the survey from Alex Morgan? This cannot be undone."
- If the user says no, nothing happens.
- If they say yes, the app sends `DELETE /api/surveys/{id}`. When the server answers `204`, the row is removed from the table and a message confirms it.

![Survey deleted](screenshots/08-deleted.png)

### Phones

The layout uses the Bootstrap grid, so it works on small screens:
- the form fields stack;
- the navbar collapses into a menu button;
- the table scrolls sideways inside its box.

<img src="screenshots/09-mobile.png" alt="Survey form on a phone" width="300">

## 9. Setup and running

### Prerequisites

- Java 21 or newer (Maven is not needed, the project has the Maven wrapper).
- Node.js 20 or newer, with npm.
- Docker Desktop, running.

### Quick start with the scripts

Run each command in its own terminal from the `3/` folder. Windows users use the `.cmd` version of each script.

| Step | macOS / Linux | Windows |
|---|---|---|
| 1. Start MySQL and wait until it's ready | `scripts/start-db.sh` | `scripts\start-db.cmd` |
| 2. Start the backend (port 8080) | `scripts/start-backend.sh` | `scripts\start-backend.cmd` |
| 3. Start the frontend (port 4200) | `scripts/start-frontend.sh` | `scripts\start-frontend.cmd` |
| 4. Optional: add 3 sample surveys | `scripts/sample-data.sh` | `scripts\sample-data.cmd` |

Then open http://localhost:4200.

Other scripts:
- `run-tests` runs the backend and frontend tests.
- `stop-db` stops MySQL and keeps the data.

### Without the scripts

```bash
docker compose up -d          # MySQL
cd backend && ./mvnw spring-boot:run     # on Windows: mvnw.cmd spring-boot:run
cd frontend && npm install && npm start
```

### Ports and configuration

| What | Where | Value |
|---|---|---|
| Frontend | `ng serve` | http://localhost:4200 |
| Backend | Spring Boot default | http://localhost:8080 |
| MySQL | `docker-compose.yml` | `localhost:3306`, database `surveydb`, user `survey` / password `survey` |
| DB connection | `backend/src/main/resources/application.properties` | JDBC URL, username, password, `ddl-auto=update` |
| API URL used by Angular | `frontend/src/app/services/survey.service.ts` | `http://localhost:8080/api/surveys` |
| Allowed origin (CORS) | `backend/.../config/CorsConfig.java` | `http://localhost:4200` |

The MySQL data is kept in the Docker volume `survey_survey-data`, so surveys are still there after a restart.

## 10. Testing

Run everything with `scripts/run-tests.sh` (or `scripts\run-tests.cmd`), or each part on its own:

```bash
cd backend && ./mvnw test
cd frontend && npx ng test --watch=false
```

**Backend: 6 tests.** They run on an in-memory H2 database (`src/test/resources/application.properties`), so they don't need MySQL or Docker.

| Test class | What it checks |
|---|---|
| `SurveyApplicationTests` | the Spring context starts |
| `SurveyRepositoryTest` | saving a survey stores its checkboxes and sets `createdAt`; `findAll` returns every survey |
| `SurveyControllerTest` | the full create, read, update, delete flow through the REST API; invalid data returns 400 with field messages; an unknown id returns 404 |

**Frontend: 17 tests.** They use Vitest and Angular's `HttpTestingController`, so no backend is needed.

| Spec file | What it checks |
|---|---|
| `app.spec.ts` | the app starts and shows the navbar and footer |
| `home.spec.ts` | the home page links to `/survey` and `/surveys` |
| `survey.service.spec.ts` | each method calls the right URL with the right HTTP method |
| `survey-form.spec.ts` | an empty form isn't sent and shows errors; a valid form is POSTed and shows the thank-you; Cancel goes home; edit mode loads, saves with PUT and handles a missing survey |
| `survey-list.spec.ts` | rows are shown; empty and error messages; delete after confirming; nothing is deleted when the user cancels; the "updated" message shows once |

Besides the automated tests, each feature was checked by hand in the browser against the real MySQL database, on desktop and phone widths.

## 11. Development history

The work was split into nine GitHub issues, one commit each, on the `assignment-3` branch.

| Commit | Message | Issue |
|---|---|---|
| `6f4e862` | Set up Spring Boot, Angular and MySQL | #1 Project setup |
| `2d9501b` | Add Survey entity and JPA repository | #2 Survey entity and repository |
| `c84ef09` | Add REST API for survey CRUD | #3 REST API |
| `f9875f5` | Add home page and app layout | #4 Frontend shell and home page |
| `6e4c55d` | Add student survey form | #5 Student survey form |
| `5f9f170` | Add list of all surveys | #6 List all surveys |
| `26ba50f` | Add update and delete for surveys | #7 Update and delete |
| `33b1244` | Add documentation and run scripts | #8 Documentation and scripts |
| (this commit) | Add author and description comments to source files | #9 File header comments |

## 12. Troubleshooting

| Problem | Fix |
|---|---|
| `start-db` says Docker is not running | Open Docker Desktop, wait until it says it's running, then try again. |
| The backend fails with "Communications link failure" | MySQL isn't up yet. Run `scripts/start-db.sh` first and wait for "MySQL is ready". |
| "Port 8080 (or 4200, or 3306) is already in use" | Another program is using the port. Stop it, or stop the old copy of this app. On macOS, `lsof -i :8080` shows what is using it. |
| The page says "Could not reach the server" | The backend isn't running. Start it and click **Try again** or submit again. |
| Start over with an empty database | `docker compose down -v` deletes the MySQL volume. The next start creates fresh tables. |
| `sample-data` fails | The backend has to be running on port 8080 first. |
