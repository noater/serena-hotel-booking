# SERENA — Hotels & Stays

![SERENA Homepage](./serena-homepage.png)

A full-stack hotel reservation application combining a Mediterranean-inspired visual identity with a functional booking system, user authentication, and relational database management.

Developed as part of my full-stack development studies, SERENA demonstrates my ability to combine software development, product design, branding, and user experience.

## Features

- Hotel catalog with descriptions and photography
- Detailed hotel and room pages
- Date-based room availability search
- Hotel reservation and booking confirmation
- Booking date validation and overlapping reservation checks
- Personal booking history
- User registration and login
- JWT-based authentication
- Password hashing with bcrypt
- Role-based authorization for users and administrators
- Protected frontend routes and backend API endpoints
- Administrator-only hotel and room creation API endpoints

## Technology Stack

| Layer          | Technology                |
| -------------- | ------------------------- |
| Frontend       | React 19, Vite 8          |
| Routing        | React Router 7            |
| Backend        | Node.js, Express 5        |
| Database       | PostgreSQL                |
| ORM            | Prisma 7                  |
| Authentication | JSON Web Tokens, bcryptjs |
| Code Quality   | ESLint                    |
| Configuration  | dotenv                    |

## Application Architecture

The application uses a React frontend connected to an Express REST API. Prisma manages communication with a PostgreSQL database.

The Express server also serves the compiled React production build, allowing the frontend and backend to run from a single server.

## Database Design

The relational database consists of four main models:

- **User:** Account information, authentication credentials, and user roles.
- **Hotel:** Hotel information, location, rating, and descriptions.
- **Room:** Room specifications, capacity, pricing, and hotel relationships.
- **Booking:** Reservation dates and relationships between users, hotels, and rooms.

The project includes Prisma migrations and a seed script containing sample data for four hotels and twenty rooms.

## REST API

| Method | Endpoint             | Access        |
| ------ | -------------------- | ------------- |
| POST   | /api/users           | Public        |
| POST   | /api/login           | Public        |
| GET    | /api/hotels          | Authenticated |
| GET    | /api/hotels/:id      | Authenticated |
| POST   | /api/hotels          | Administrator |
| GET    | /api/rooms           | Authenticated |
| GET    | /api/rooms/:id       | Authenticated |
| GET    | /api/rooms/available | Public        |
| POST   | /api/rooms           | Administrator |
| POST   | /api/bookings        | Authenticated |
| GET    | /api/bookings/my     | Authenticated |

## Local Installation

### Prerequisites

- Node.js 22.12+ or a compatible newer version
- npm
- PostgreSQL database

### 1. Install dependencies

From the project root:

```bash
npm ci
npm --prefix client ci
```

### 2. Configure environment variables

Create a `.env` file in the project root:

```env
DATABASE_URL="your_postgresql_connection_string"
JWT_SECRET="your_own_secure_random_secret"
```

Environment variables and credentials are excluded from version control.

### 3. Prepare the database

Use a new, dedicated development database.

```bash
npx prisma generate
npx prisma migrate deploy
node seed.js
```

The seed script populates the database with sample hotels and rooms.

### 4. Build the frontend

```bash
npm --prefix client run build
```

### 5. Start the application

```bash
node server.js
```

Open:

http://127.0.0.1:8000

Use this exact address to match the current frontend API configuration.

## Design Approach

SERENA was designed to offer a calm, welcoming alternative to conventional hotel booking platforms.

The visual identity combines warm ivory backgrounds, terracotta accents, elegant typography, and atmospheric hotel imagery to create a relaxed Mediterranean experience.

## Project Status

Educational full-stack portfolio project.

The production build, server startup, hotel catalog, room details, and authenticated booking history have been manually verified.

The project is not intended for live commercial reservations. Automated backend tests and production-level concurrency protection are potential future improvements.

## Author

**Noa Terliuc**

Full-Stack Developer | Physical Product Designer & Inventor

GitHub: https://github.com/noater
