# F1 Lap Time Predictor

A React frontend with a Java Spring Boot backend for a lap time prediction dashboard. This project converts the static `f1_lap_time_predictor.html` UI into a proper structured web app with frontend and backend folders.

## Structure

- `frontend/` — Vite + React application
- `backend/` — Spring Boot Java API

## Frontend

Install dependencies:

```bash
cd frontend
npm install
```

Start the development server:

```bash
npm run dev
```

The app will run at `http://localhost:5173`.

## Backend

Build and run the Java API:

```bash
cd backend
mvn spring-boot:run
```

The API listens at `http://localhost:8080`.

## Notes

- The frontend calls `http://localhost:8080/api/predict` for lap time predictions.
- You can use the frontend without backend connectivity, but the prediction API provides the end-to-end example.
