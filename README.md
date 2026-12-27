# EventEase – Event Booking and Management System

## Project Overview

EventEase is a full-stack web application developed to simplify event discovery and ticket booking. Users can browse events, view event details, book tickets, and manage their bookings. Administrators can manage events, monitor bookings, and view dashboard statistics.

## Technologies Used

### Frontend
- React.js
- HTML5
- CSS3
- JavaScript

### Backend
- Java 21
- Spring Boot
- Spring Data JPA
- Spring Security
- JWT Authentication
- Maven

### Database and Development Tools
- MySQL
- MySQL Workbench
- Eclipse IDE
- Visual Studio Code
- Postman
- Swagger / OpenAPI
- Git and GitHub

## Main Features

### User Features
- User registration and login
- Browse and search events
- Filter events by category
- View event details
- Book event tickets
- View booking confirmation
- View booking history
- Cancel eligible bookings
- User dashboard

### Admin Features
- Admin login
- Admin dashboard with statistics
- Add, update, and deactivate events
- Manage event bookings
- View event-wise booking statistics
- View registered users

## Database

The application uses MySQL to store and manage:

- User accounts
- Event categories
- Events
- Bookings

**Database name:** `eventease_db`

The database schema and Entity Relationship Diagram (ER Diagram) are included in the repository.

## Project Structure

```text
Event-Booking-Management-System/
│
├── frontend/                         # React frontend
│
├── eventease-backend/                # Spring Boot backend
│
├── EventEase_Database_Model.mwb      # MySQL Workbench model
├── EventEase_Database_Schema.sql     # Database schema
├── EventEase_ER_Diagram.png          # ER diagram
├── EventEase_API_Documentation.json  # OpenAPI documentation
├── EventEase_Postman_Collection.json # Postman API collection
│
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

Install the following software before running the project:

- Java Development Kit (JDK) 21
- Node.js and npm
- MySQL Server and MySQL Workbench
- Eclipse IDE
- Visual Studio Code

### 1. Clone the Repository

```bash
git clone https://github.com/Ishachaukhande/Event-Booking-Management-System.git
```

Open the downloaded project folder.

### 2. Database Setup

1. Start MySQL Server.
2. Open MySQL Workbench.
3. Create the database:

```sql
CREATE DATABASE eventease_db;
```

4. Configure the database connection in the backend.
5. The application uses Spring Data JPA to manage database tables.

### 3. Backend Setup

1. Open the `eventease-backend` folder in Eclipse as an existing Maven project.
2. Configure the following environment variables:

```text
DB_USERNAME=your_mysql_username
DB_PASSWORD=your_mysql_password
JWT_SECRET=your_secure_jwt_secret
```

3. Ensure that MySQL Server is running.
4. Run `EventeaseBackendApplication.java` as a Spring Boot application.

The backend runs at:

```text
http://localhost:8085
```

### 4. Frontend Setup

1. Open the `frontend` folder in Visual Studio Code.
2. Open the terminal.
3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

The frontend runs at:

```text
http://localhost:5173
```

## API Documentation and Testing

- REST APIs are tested using Postman.
- The Postman collection is available in `EventEase_Postman_Collection.json`.
- OpenAPI documentation is available in `EventEase_API_Documentation.json`.
- Swagger UI is available after starting the backend:

```text
http://localhost:8085/swagger-ui/index.html
```

## GitHub Repository

[EventEase – Event Booking and Management System](https://github.com/Ishachaukhande/Event-Booking-Management-System)

## Project Purpose

This project was developed as part of a Java Full Stack internship to gain practical experience in frontend development, backend development, REST API integration, database management, authentication, authorization, and event booking workflows.