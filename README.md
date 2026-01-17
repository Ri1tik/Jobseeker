# Job Portal

A comprehensive job portal application featuring a FastAPI backend and a React frontend.

## Project Structure

- `backend/`: FastAPI application handling API requests, database interactions, and business logic.
- `frontend/`: React application built with Vite, providing the user interface.

## Setup Instructions

### Backend

1.  Navigate to the backend directory:
    ```bash
    cd backend
    ```

2.  (Optional but recommended) Create and activate a virtual environment:
    ```bash
    python -m venv venv
    # Windows
    .\venv\Scripts\activate
    # macOS/Linux
    source venv/bin/activate
    ```

3.  Install dependencies:
    ```bash
    pip install -r requirements.txt
    ```

4.  Run the application:
    ```bash
    uvicorn main:app --reload
    ```
    The API will be available at `http://localhost:8000`.

### Frontend

1.  Navigate to the frontend directory:
    ```bash
    cd frontend
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

3.  Run the development server:
    ```bash
    npm run dev
    ```
    The application will be available at `http://localhost:5173`.

## Features

- Job Listing and Search
- Job Matching Engine
- Skills Gap Analysis
- User Authentication (Planned)
