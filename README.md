# Houses & Bookings — Full-Stack House Rental Web App

A full-stack house rental management platform built with a **Kotlin / http4k** REST API, **PostgreSQL** (plain JDBC) and a modular **Vanilla JavaScript** Single-Page Application (SPA). Developed incrementally over four phases for the Software Laboratory course at ISEL (Instituto Superior de Engenharia de Lisboa).

> **Note:** The app was originally deployed via Docker on Render's free tier; the live demo is currently offline, so see the instructions below to run it locally or via Docker.

---

## Features

* **Authentication & Sessions:** User registration and login with **BCrypt** password hashing, UUID Bearer token authentication and `sessionStorage`-backed SPA sessions.
* **Hierarchical Locations:** Strict 5-level geographic hierarchy (`COUNTRY > REGION > CITY > MUNICIPALITY > LOCALITY`) with parent validation, duplicate checks and partial-name autocomplete.
* **House Management & Search:** Create houses (restricted to `LOCALITY`-level locations), browse paginated listings and filter simultaneously by house title and location name (`AND` query).
* **Bookings & Availability:** Full booking CRUD with date-overlap prevention, date-interval filtering, user booking history and a monthly availability calendar view.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Backend** | Kotlin (JVM 21), http4k, Jetty, kotlinx.serialization, jBCrypt |
| **Database** | PostgreSQL, JDBC (`PGSimpleDataSource`), SQL |
| **Frontend** | Vanilla JavaScript (ES Modules), custom Hash Router & DOM DSL, Bootstrap 5 |
| **Testing** | JUnit 5 & `kotlin.test` (service + handler tests), Mocha & Chai (SPA router + mocked `fetch` service tests) |
| **Docs & Ops** | OpenAPI 3.1 (`docs/openapi.yaml`), Gradle, Docker |

---

## Architecture

* **Backend (`src/main/kotlin/pt/isel/ls/houses/`):** Layered into `webapi` (http4k handlers + DTOs + centralized exception mapping), `services` (business rules & validation), `domain` (entities & domain exceptions) and `data` (repository interfaces with interchangeable `postgres` and `mem` implementations).
* **Frontend (`static-content/`):** Structured in an MVC-style split across `spa/services` (API calls), `spa/views` (presentational components built with `utils/dsl.js`) and `spa/handlers` (controllers wired to `router.js`).
* **Documentation:** Full architecture report in [`docs/ProjectReport.md`](docs/ProjectReport.md) and API specification in [`docs/openapi.yaml`](docs/openapi.yaml).

---

## Getting Started

### Prerequisites
* JDK 21
* PostgreSQL (running locally on port `5432`)

### 1. Set up the database
Create a PostgreSQL database (by default `DbConnection.kt` connects to `houses_db_test` with user/password `postgres`, or uses the `JDBC_DATABASE_URL` environment variable if set) and initialize the schema:

```bash
psql -U postgres -d houses_db_test -f src/main/sql/createTables.sql
```
### 2. Run the server

```bash 
./gradlew run
```

The API and SPA will be available at http://localhost:8080.

### 3. Run with Docker (optional)

```bash
./gradlew build
docker build -t house-rental-spa .
docker run -p 8080:8080 -e JDBC_DATABASE_URL="jdbc:postgresql://host.docker.internal:5432/houses_db_test?user=postgres&password=postgres" house-rental-spa
```
---

## Running Tests

- **Backend (JUnit — services & HTTP handlers using in-memory repositories):**

```bash
./gradlew test
```

- **Frontend (Mocha & Chai — router and service layer with mocked fetch):**
  With the server running, open http://localhost:8080/tests/index.html in your browser.
---

## Contributors
- **Jorge Silva** - User Logic, Location Logic, DB Connection, Error Handling, Frontend, Project Report, Tests <br>
- **Miguel Faria** - House Logic, Frontend, Tests, <br>
- **Przemyslaw Idziak** - Booking Logic, Authorization, DOM DSL, Structure, Docker & Render Deployment, Tests 


