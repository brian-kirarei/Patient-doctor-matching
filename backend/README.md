# Backend - Patient Doctor (Express + Postgres)

## Setup

1. Install node dependencies:
   ```
   npm install
   ```

2. Create a Postgres database and set `DATABASE_URL` in `.env`:
   ```
   DATABASE_URL=postgresql://user:pass@localhost:5432/patient_doctor
   ```

3. Run the migrations (apply `src/models/migrations.sql` contents to DB).
   You can run it with `psql` or a DB GUI.

4. Import seed CSVs into the `hospitals` and `doctors` tables or use the provided helper.

5. Run the server:
   ```
   npm run dev
   ```

API:
- GET /search?q=&specialty=&city=
- GET /doctors/:id
- POST /requests
