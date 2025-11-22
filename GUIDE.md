# StockMaster Setup Guide

Follow these instructions to set up and run the StockMaster application on your local machine.

## Prerequisites

- **Node.js** (v18 or higher)
- **Docker Desktop** (for the database)
- **Git**

## 1. Database Setup

We use Docker to run a PostgreSQL database.

1. Open a terminal in the project root directory.
2. Run the following command to start the database container:
   ```bash
   docker-compose up -d
   ```
   This will start a PostgreSQL instance on port 5432.

## 2. Backend Setup

1. Open a new terminal and navigate to the `backend` directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up the environment variables:
   - Create a `.env` file in the `backend` directory (if it doesn't exist).
   - Ensure it contains the database connection string (matches docker-compose):
     ```
     DATABASE_URL="postgresql://postgres:postgres@localhost:5432/stock_master?schema=public"
     JWT_SECRET="your-secret-key"
     PORT=5000
     ```

4. Run database migrations:
   ```bash
   npm run prisma:migrate
   ```

5. Seed the database with initial data:
   ```bash
   npm run seed
   ```

6. Start the backend server:
   ```bash
   npm run dev
   ```
   The server will start on `http://localhost:5000`.

## 3. Frontend Setup

1. Open a new terminal and navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:3000`.

## 4. Accessing the App

- Open your browser and go to `http://localhost:3000`.
- Login with the seeded credentials (check `backend/prisma/seed.js` or use default if known, typically `admin@example.com` / `password`).

## Troubleshooting

- **Database Connection Error**: Ensure Docker is running and the container is up (`docker ps`).
- **Prisma Errors**: Try running `npx prisma generate` in the backend folder.
- **Port Conflicts**: Ensure ports 3000, 5000, and 5432 are free.
