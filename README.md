# EventHub – Event Management & Registration Platform

EventHub is a full-stack web application that helps organizations create, publish, and manage events. Visitors can discover public events, view event details, and register without creating an account.

## Features

### Organization Management
- Organization registration and login.
- Secure password hashing using BCrypt.
- JWT-based authentication.
- Organization-specific access to events and participants.

### Event Management
- Create and manage events.
- Save events as drafts or publish them.
- Generate public event URLs using unique slugs.
- View event statistics on the dashboard.

### Landing Page Builder
- Customize event headlines and subheadlines.
- Add event descriptions and banner image URLs.
- Select a theme and primary brand color.
- Preview the event landing page.

### Registration Form Builder
- Add custom registration fields.
- Support text, email, number, dropdown, and radio field types.
- Configure required fields and dropdown/radio options.

### Ticket Management
- Create free ticket categories.
- Set ticket capacity.
- Track booked and available seats.
- Prevent registrations when a category is full.

### Public Event Registration
- Browse published events without logging in.
- Search for events.
- View event details and ticket availability.
- Register using personal information and custom fields.
- Receive registration confirmation by email.

### Participant Management
- View registered participants.
- Search and filter participant records.
- Cancel registrations.
- Release ticket capacity after cancellation.
- Export participant information as CSV.

## Technology Stack

**Frontend**
- React
- JavaScript
- HTML5 and CSS3
- Axios
- React Router
- Vite

**Backend**
- Java 17
- Spring Boot
- Spring Web MVC
- Spring Data JPA
- Spring Security
- JWT Authentication
- Maven
- Java Mail

**Database**
- MySQL 8

## Project Structure

```text
EventHub-Platform/
│
├── backend/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/eventhub/
│   │   │   │   ├── config/
│   │   │   │   ├── controller/
│   │   │   │   ├── dto/
│   │   │   │   ├── entity/
│   │   │   │   ├── exception/
│   │   │   │   ├── repository/
│   │   │   │   ├── security/
│   │   │   │   ├── service/
│   │   │   │   └── EventhubBackendApplication.java
│   │   │   └── resources/
│   │   │       └── application.properties
│   │   └── test/
│   ├── .env.example
│   └── pom.xml
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   └── package.json
│
└── .gitignore
```

## Database Schema

Database name: `eventhub_db`

The application uses the following main tables:

| Table | Purpose |
|---|---|
| organizations | Organization accounts and login details |
| events | Event information and publishing status |
| event_pages | Custom event landing page details |
| registration_fields | Dynamic registration form fields |
| ticket_categories | Ticket prices and capacity |
| participants | Participant registration details |

## Setup and Installation

### 1. Clone the repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd EventHub-Platform
```

### 2. Database Setup

Install and start MySQL 8.

Create the database:

```sql
CREATE DATABASE eventhub_db;
```

The backend uses Hibernate to update the database schema when it starts.

### 3. Backend Configuration

Open the backend project.

Configure the environment variables using the values in `backend/.env.example`:

- `DB_URL`
- `DB_USERNAME`
- `DB_PASSWORD`
- `JWT_SECRET`
- `MAIL_HOST`
- `MAIL_PORT`
- `MAIL_USERNAME`
- `MAIL_PASSWORD`

Use your own database credentials, a secure Base64 JWT secret, and email application credentials.

The `.env.example` file is a configuration template. Spring Boot does not automatically load it; configure these variables in your IDE run configuration or your operating system environment.

### 4. Run the Backend

Open a terminal inside the `backend` folder:

```bash
mvnw.cmd spring-boot:run
```

The backend runs at:

`http://localhost:8080`

### 5. Frontend Configuration

Open a terminal inside the `frontend` folder.

Create a local `.env` file using `frontend/.env.example` as a template.

The API URL is:

```env
VITE_API_BASE_URL=http://localhost:8080
```

### 6. Run the Frontend

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The frontend runs at:

`http://localhost:5173`

## API Overview

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/organizations/register` | Register an organization |
| POST | `/api/organizations/login` | Organization login |
| GET | `/api/dashboard` | Get dashboard statistics |
| GET | `/api/events` | Get organization events |
| POST | `/api/events` | Create an event |
| GET | `/api/public/events` | Browse published events |
| GET | `/api/public/events/{slug}` | View a public event |
| GET | `/api/public/events/{slug}/page` | Get event landing page |
| GET | `/api/public/events/{slug}/registration-fields` | Get registration fields |
| GET | `/api/public/events/{slug}/ticket-categories` | Get ticket availability |
| POST | `/api/public/events/{slug}/registrations` | Register for an event |

Additional endpoints support landing page configuration, registration form management, ticket category management, participant search, cancellation, and CSV export.

## Security

- Passwords are hashed using BCrypt.
- JWT tokens are used for authenticated requests.
- Protected endpoints require authentication.
- Event and participant operations are scoped to the authenticated organization.
- Public endpoints provide access only to published event information.
- Environment variables are used for database, JWT, and email configuration.
- Secret and local environment files are excluded from Git.

## Testing

The following functionality was manually checked during development:

- Organization registration and login.
- JWT authentication.
- Organization-level event isolation.
- Event creation and publishing.
- Public event browsing.
- Landing page and registration form configuration.
- Ticket capacity and availability.
- Participant registration and duplicate prevention.
- Confirmation email delivery.
- Participant search and filtering.
- Registration cancellation and seat release.
- CSV export.

Run backend tests with:

```bash
mvnw.cmd test
```

## Assumptions and Scope

- The application supports free ticket categories only.
- Payment gateway integration is not included.
- Public visitors do not need an account to register.
- Each event belongs to an organization.
- Only published events are publicly accessible.
- Email confirmation requires valid SMTP configuration.
- No default demo organization credentials are provided. Create an organization through the registration page to get started.

## Future Improvements

- QR-code-based event tickets.
- Admin panel.
- More landing page templates.
- Drag-and-drop form builder.
- Event analytics and charts.
- Automated integration and security tests.
- Cloud deployment and file uploads.

## Author

**Pavithra Mekala**

Java Full Stack Developer

GitHub: https://github.com/Pavithra734