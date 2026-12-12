# Placement Prep Hub – Lite

Full-stack placement preparation tracker using **MySQL**, **Spring Boot**, and a **HTML/CSS/JavaScript** frontend.

## Project Structure

- `database/schema.sql` – MySQL schema (`placement_prep` database and 5 tables)
- `backend/` – Spring Boot 3.5.6 REST API (`Java 21`, Spring Data JPA, MySQL Connector)
- `frontend/` – Static dashboard, Companies, LeetCode Tracker, Daily Planner, Statistics, and Profile pages

## Setup & Run

1. **Initialize MySQL database**:
   Run `database/schema.sql` in MySQL Workbench or MySQL CLI:
   ```powershell
   & "C:\Program Files\MySQL\MySQL Server 8.0\bin\mysql.exe" -u root -p < database\schema.sql
   ```

2. **Configure MySQL credentials** (if different from `root` / `Admin@123`):
   Edit `backend/src/main/resources/application.properties` or set `DB_USER` / `DB_PASSWORD` environment variables.

3. **Start Spring Boot backend**:
   ```powershell
   $env:JAVA_HOME = "C:\Program Files\Java\jdk-21"
   & "C:\Users\mithu\.m2\wrapper\dists\apache-maven-3.9.11-bin\6mqf5t809d9geo83kj4ttckcbc\apache-maven-3.9.11\bin\mvn.cmd" -f backend\pom.xml spring-boot:run
   ```

4. **Open the app**:
   Visit `http://localhost:8080/index.html` in your browser.
