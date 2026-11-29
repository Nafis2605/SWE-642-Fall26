# Student Survey - Project Documentation

SWE 642, Assignment 4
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

**What changed from Assignment 3:** Assignment 3 built the frontend with Angular. Assignment 4 rebuilds the same frontend in React. It has the same pages, the same addresses, the same look and the same features. The Spring Boot backend and the MySQL database are the same as before. The only backend change is the CORS setting, which now allows the React dev server on port 5173.

The assignment asked for these things. This is where each one lives in the React app:

| Requirement | Where it is |
|---|---|
| Welcome home page with links to the Student Survey and List All Surveys | `frontend/src/pages/Home.jsx` |
| Survey form that shows an acknowledgement after Submit, saved through a REST call that uses JPA | `frontend/src/pages/SurveyForm.jsx`, `createSurvey()` in `frontend/src/api/surveys.js`, `POST /api/surveys` |
| List all surveys | `frontend/src/pages/SurveyList.jsx`, `GET /api/surveys` |
| Update and delete a survey (full CRUD) | Edit and Delete buttons on the list, `PUT` and `DELETE /api/surveys/{id}` |
| Same routing as the Angular version | `frontend/src/App.jsx` with react-router-dom |
| All CRUD calls through the Fetch API | `frontend/src/api/surveys.js` |

The form has every field from the revised survey:
- **Text boxes (all required):** first name, last name, street address, city, state, zip, telephone number, e-mail and date of survey.
- **Checkboxes:** students, location, campus, atmosphere, dorm rooms, sports.
- **Radio buttons:** friends, television, internet, other.
- **Dropdown:** Very Likely, Likely, Unlikely.
- **Text area:** additional comments.
- **Buttons:** Submit and Cancel.

## 2. Tech stack

| Part | Technology | Version |
|---|---|---|
| Frontend | React with function components and hooks (`useState`, `useEffect`) | 19.3 |
| Build tool / dev server | Vite | 8.4 |
| Routing | react-router-dom (`BrowserRouter`, `Routes`, `useParams`, `useNavigate`) | 7.18 |
| HTTP calls | Fetch API (built into the browser) | |
| Styling | Bootstrap CSS, plus the GMU green and gold styles from Assignments 2 and 3 | 5.3 |
| Backend | Spring Boot (Web MVC, Data JPA, Validation) | 4.2.0 |
| Language | Java | 21 |
| Database | MySQL, running in Docker | 8.4 |
| Tests | JUnit 5 + MockMvc + H2 (backend), Vitest + React Testing Library (frontend) | |

## 3. Architecture

```mermaid
flowchart LR
    B["Browser<br/>React app<br/>localhost:5173"] -- "HTTP + JSON<br/>/api/surveys" --> C
    subgraph S["Spring Boot - localhost:8080"]
        C["SurveyController<br/>REST endpoints"] --> SV["SurveyService<br/>CRUD logic"]
        SV --> R["SurveyRepository<br/>Spring Data JPA"]
    end
    R -- "JDBC (Hibernate)" --> DB[("MySQL 8.4<br/>Docker, port 3306")]
```

There are three separate parts:

- **Frontend:** a React app that Vite serves on port 5173. It talks to the backend only through HTTP.
- **Backend:** a Spring Boot app on port 8080, split into layers:
  - the **controller** handles HTTP;
  - the **service** has the logic;
  - the **repository** talks to the database.
- **Database:** MySQL in a Docker container on port 3306. Hibernate creates the tables from the `Survey` class.

**Example: what happens when a student clicks Submit**

1. `handleSubmit` in `SurveyForm.jsx` runs `validateSurvey()`. If something is wrong, it shows the messages and stops.
2. It calls `createSurvey()` from `api/surveys.js`, which uses `fetch` to send `POST /api/surveys` with the survey as JSON.
3. `SurveyController.create()` receives it. `@Valid` checks the same rules again on the server.
4. `SurveyService.create()` calls `SurveyRepository.save()`. Hibernate inserts one row into `surveys` and one row per ticked checkbox into `survey_liked_most`.
5. The controller returns `201 Created` with the saved survey, including its new `id`.
6. The form stores the result in state with `setSaved()`, and React redraws the page with the thank-you message.

Because the frontend and backend run on different ports, the browser treats calls between them as cross-origin. `CorsConfig` allows requests from `http://localhost:5173`.

## 4. Project structure

```
4/
├── backend/                         Spring Boot REST API (same as Assignment 3)
│   └── src/main/java/edu/gmu/swe642/survey/
│       ├── model/                   Survey entity and enums
│       ├── repository/              SurveyRepository (extends JpaRepository)
│       ├── service/                 SurveyService
│       ├── controller/              SurveyController (the five REST endpoints)
│       ├── exception/               404 / 400 error handling
│       └── config/                  CorsConfig (allows localhost:5173)
├── frontend/                        React app (Vite)
│   ├── index.html                   the one HTML page, React draws inside <div id="root">
│   ├── vite.config.js               dev server, build and test settings
│   └── src/
│       ├── main.jsx                 starting point: loads the styles, wraps App in BrowserRouter
│       ├── App.jsx                  navbar, the list of routes, footer
│       ├── api/surveys.js           every call to the REST API (Fetch API)
│       ├── components/              Navbar, Footer, TextField
│       ├── pages/                   Home, SurveyForm, SurveyList
│       ├── survey.js                answer choices, validation rules, date and label helpers
│       ├── styles.css               GMU colours and shared styles
│       ├── setupTests.js            test setup
│       └── *.test.js(x)             frontend tests
├── scripts/                         start / stop / test scripts (.sh and .cmd) and sample data
├── docs/                            this file and the screenshots
├── docker-compose.yml               MySQL container for Assignment 4
└── README.md
```

Every source file starts with a short comment that gives the author (Fahim Arsad Nafis) and says in a sentence or two what the file does. The React files also have short comments that explain the React parts, like what a hook does or why an input is controlled.

## 5. Database

The database is the same as in Assignment 3. Hibernate creates the tables on startup (`spring.jpa.hibernate.ddl-auto=update`).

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

A student can tick more than one checkbox, so those answers go in their own table. In `Survey.java` the field is a `Set<String>` marked with `@ElementCollection`.

Assignment 4 uses its own Docker container (`survey4-db`) and data volume, so the Assignment 3 data stays separate.

## 6. REST API

Base URL: `http://localhost:8080/api/surveys`. The endpoints are the same as in Assignment 3.

| Method | Path | Request body | Success | Errors | React function |
|---|---|---|---|---|---|
| GET | `/api/surveys` | - | `200` list of surveys | - | `getSurveys()` |
| GET | `/api/surveys/{id}` | - | `200` one survey | `404` | `getSurvey(id)` |
| POST | `/api/surveys` | survey JSON | `201` saved survey | `400` | `createSurvey(survey)` |
| PUT | `/api/surveys/{id}` | survey JSON | `200` updated survey | `400`, `404` | `updateSurvey(id, survey)` |
| DELETE | `/api/surveys/{id}` | - | `204` no content | `404` | `deleteSurvey(id)` |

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

**Error responses** and how the React app shows them

| Case | Status | Body | What the page shows |
|---|---|---|---|
| A field breaks a validation rule | 400 | `{"message": "Validation failed", "errors": {...}}` | the field messages joined together |
| No survey with that id | 404 | `{"message": "Survey 99 not found"}` | "Survey 99 not found" |
| Backend not running | - | - | "Could not reach the server. Make sure the backend is running on port 8080." |

All five functions go through one `request()` helper in `api/surveys.js`. It calls `fetch`, checks `response.ok`, and turns any failure into an `Error` with one of the messages above. The pages call these functions with `await` inside `try`/`catch`, or with `.then()` inside `useEffect`.

## 7. Validation rules

The same rules are checked twice: in the browser by `validateSurvey()` in `frontend/src/survey.js` for quick feedback, and on the server by the annotations on `Survey.java`.

| Field | Rule | Message |
|---|---|---|
| First name, last name, street address, city | not blank | "First name is required", ... |
| State | 2 letters | "State must be 2 letters, like VA" |
| Zip | 5 digits, or 5+4 (`22030-1234`) | "Zip must be 5 digits, like 22030" |
| Telephone | `###-###-####` | "Telephone must look like 703-555-1234" |
| E-mail | valid e-mail address | "Email is not valid" |
| Date of survey | required | "Survey date is required" |
| Checkboxes, radio, dropdown, comments | optional | - |

Errors show after the first Submit, and each one goes away as soon as that field is fixed. The state is sent in upper case, so `va` is saved as `VA`.

## 8. Frontend pages and features

| Route | Page | Component |
|---|---|---|
| `/` | Home | `pages/Home.jsx` |
| `/survey` | Student Survey form | `pages/SurveyForm.jsx` |
| `/surveys` | List All Surveys | `pages/SurveyList.jsx` |
| `/surveys/:id/edit` | Edit a survey (same form) | `pages/SurveyForm.jsx` |
| anything else | redirects to home | `<Navigate to="/" />` |

The routes are listed in `App.jsx` inside `<Routes>`. The navbar and footer sit outside the routes, so they show on every page.
- **Navbar:** `NavLink` highlights the current page in gold. A `useState` value opens and closes the menu on phones.
- **Page titles:** each page sets the browser tab title in a `useEffect`.

### Home page

A short welcome and two cards with `Link` buttons to the form and the list.

![Home page](screenshots/01-home.png)

### Student survey (create)

**How the form works:**
- All the answers are kept in one state object (`useState(emptySurvey())`).
- Every input is a controlled component: it shows its value from that object and updates it through `onChange`. One `handleChange` function works for every field because each input has a `name` that matches a field in the survey.
- The nine text boxes use a small `TextField` component that gets its label, value, error and `onChange` through props.
- The checkboxes, radio buttons and dropdown options are drawn with `map()` from the lists in `survey.js`.

![Survey form](screenshots/02-survey-form.png)

**Submitting with errors:**
- Every required field that is missing or wrong turns red, with its message under it.
- The page scrolls to the first problem.
- Nothing is sent to the server.

![Validation messages](screenshots/03-validation.png)

**When everything is valid**, Submit calls `createSurvey()`. When the server answers, the form is replaced by an acknowledgement with the student's name, the date and the survey number. If the backend can't be reached or rejects the data, the message shows above the buttons and the typed answers stay. **Cancel** uses `useNavigate` to go back home.

![Acknowledgement](screenshots/04-acknowledgement.png)

### List all surveys (read)

**How the list works:**
- When the page opens, a `useEffect` calls `getSurveys()` and stores the result with `setSurveys()`.
- The table is drawn with `surveys.map(...)`, and each row has a `key` so React can tell the rows apart.
- Values like `VERY_LIKELY` show as "Very Likely".
- While loading, the page says "Loading surveys...". With no surveys, it shows a message and a link to the form.
- If the backend is down, it shows the error and a **Try again** button. The button changes a counter that the effect depends on, so the fetch runs again.

![All surveys](screenshots/05-survey-list.png)

### Edit a survey (update)

**Edit** opens `/surveys/{id}/edit`. This is the same form component:
- `useParams()` reads the id from the address.
- A `useEffect` loads that survey with `getSurvey(id)` and fills in every field, including the checkboxes, the radio button and the dropdown.
- The button changes to **Save Changes**, and saving calls `updateSurvey()` (PUT).
- If the id doesn't exist, the page shows "Survey N not found" with a link back to the list.

![Edit survey](screenshots/06-edit-survey.png)

**After saving:**
- `navigate('/surveys', { state: { notice } })` goes back to the list and passes the message along.
- The list loads again with the new values and shows the message.
- The message is then cleared from the browser history, so a refresh doesn't show it again.
- **Cancel** goes back to the list without saving.

![Survey updated](screenshots/07-updated.png)

### Delete a survey (delete)

**Delete** asks with the browser's confirmation dialog first, for example "Delete the survey from Alex Morgan? This cannot be undone."
- If the user says no, nothing happens.
- If they say yes, `deleteSurvey()` sends DELETE. When the server answers, the row is removed from the list in state, React redraws the table, and a message confirms the delete.

![Survey deleted](screenshots/08-deleted.png)

### Phones

The layout uses the Bootstrap grid, so it works on small screens:
- the form fields stack;
- the navbar collapses into a menu button;
- the table scrolls sideways inside its box.

<img src="screenshots/09-mobile.png" alt="Survey form on a phone" width="300">

## 9. Setup and running

### Prerequisites

- Java 21 or newer (Maven isn't needed, the project has the Maven wrapper).
- Node.js 20.19 or newer, with npm.
- Docker Desktop, running.

### Quick start with the scripts

Run each command in its own terminal from the `4/` folder. Windows users use the `.cmd` version of each script.

| Step | macOS / Linux | Windows |
|---|---|---|
| 1. Start MySQL and wait until it's ready | `scripts/start-db.sh` | `scripts\start-db.cmd` |
| 2. Start the backend (port 8080) | `scripts/start-backend.sh` | `scripts\start-backend.cmd` |
| 3. Start the React app (port 5173) | `scripts/start-frontend.sh` | `scripts\start-frontend.cmd` |
| 4. Optional: add 3 sample surveys | `scripts/sample-data.sh` | `scripts\sample-data.cmd` |

Then open http://localhost:5173.

Other scripts:
- `run-tests` runs the backend and frontend tests.
- `stop-db` stops MySQL and keeps the data.

### Without the scripts

```bash
docker compose up -d                       # MySQL
cd backend && ./mvnw spring-boot:run       # on Windows: mvnw.cmd spring-boot:run
cd frontend && npm install && npm run dev  # React app
```

### Ports and configuration

| What | Where | Value |
|---|---|---|
| React app | Vite dev server | http://localhost:5173 |
| Backend | Spring Boot default | http://localhost:8080 |
| MySQL | `docker-compose.yml` | `localhost:3306`, database `surveydb`, user `survey` / password `survey` |
| DB connection | `backend/src/main/resources/application.properties` | JDBC URL, username, password, `ddl-auto=update` |
| API URL used by React | `frontend/src/api/surveys.js` | `http://localhost:8080/api/surveys` |
| Allowed origin (CORS) | `backend/.../config/CorsConfig.java` | `http://localhost:5173` |

Assignments 3 and 4 both use port 3306 for MySQL, so only one database can run at a time. Run `scripts/stop-db.sh` in one folder before `scripts/start-db.sh` in the other. The data in each one is kept.

## 10. Testing

Run everything with `scripts/run-tests.sh` (or `scripts\run-tests.cmd`), or each part on its own:

```bash
cd backend && ./mvnw test
cd frontend && npm test
```

**Backend: 6 tests**, the same as in Assignment 3. They run on an in-memory H2 database, so they don't need MySQL or Docker.

| Test class | What it checks |
|---|---|
| `SurveyApplicationTests` | the Spring context starts |
| `SurveyRepositoryTest` | saving a survey stores its checkboxes and sets `createdAt`; `findAll` returns every survey |
| `SurveyControllerTest` | the full create, read, update, delete flow; invalid data returns 400; an unknown id returns 404 |

**Frontend: 9 tests** with Vitest and React Testing Library. They draw the components in a fake browser page (jsdom). The API calls are replaced with fakes (`vi.mock`), so no backend is needed.

| Test file | What it checks |
|---|---|
| `survey.test.js` | the required fields, the format messages, the date format and the answer labels |
| `App.test.jsx` | the home page links to the form and the list; an unknown address goes home |
| `pages/SurveyForm.test.jsx` | an empty Submit shows errors and sends nothing; a filled-in survey is sent and shows the thank-you message |
| `pages/SurveyList.test.jsx` | the rows from the backend are shown; Delete after confirming removes the row |

Besides the automated tests, each feature was checked by hand in the browser against the real MySQL database, on desktop and phone widths.

## 11. Development history

Assignment 4 started as a copy of Assignment 3 (commit `284d0ba`) on the `assignment-4` branch. The React work was split into seven GitHub issues, one commit each:

| Commit | Message | Issue |
|---|---|---|
| `b8017b2` | Set up React app with Vite | #10 Set up the React app |
| `b395348` | Add layout, home page and routing | #11 Layout, home page and routing |
| `518bbcb` | Add API calls with the Fetch API | #12 API calls with the Fetch API |
| `a0e8e08` | Add student survey form | #13 Student survey form |
| `5cbf699` | Add list of all surveys | #14 List all surveys |
| `4de9791` | Add update and delete for surveys | #15 Update and delete a survey |
| (this commit) | Add frontend tests and update documentation | #16 Tests, documentation and scripts |

The history of the backend and the Angular version is on the `assignment-3` branch.

## 12. Troubleshooting

| Problem | Fix |
|---|---|
| `start-db` says Docker is not running | Open Docker Desktop, wait until it says it's running, then try again. |
| `start-db` fails because port 3306 is in use | The Assignment 3 database is probably running. Run `scripts/stop-db.sh` in the `3/` folder first. |
| The backend fails with "Communications link failure" | MySQL isn't up yet. Run `scripts/start-db.sh` first and wait for "MySQL is ready". |
| "Port 8080 (or 5173) is already in use" | Another program is using the port. Stop it, or stop the old copy of this app. On macOS, `lsof -i :8080` shows what is using it. |
| The page says "Could not reach the server" | The backend isn't running. Start it and click **Try again** or submit again. |
| The browser blocks the request with a CORS error | The React app must be opened at http://localhost:5173, the address the backend allows. |
| Start over with an empty database | `docker compose down -v` deletes the MySQL volume for Assignment 4. The next start creates fresh tables. |
