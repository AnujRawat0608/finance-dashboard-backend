 Finance Dashboard Backend

A role-based finance data management REST API built with Node.js, Express, and Supabase.

 Tech Stack
Runtime: Node.js
Framework: Express
Database: Supabase (PostgreSQL)
Auth: Supabase Auth (JWT)
Validation: Joi

 Project Structure

src/
├── config/          Supabase client and environment config
├── middleware/      Auth, RBAC, validation, error handling
├── modules/
│   ├── auth/        Login and logout
│   ├── users/       User management
│   ├── records/     Financial records CRUD
│   └── dashboard/   Aggregated analytics
└── utils/           Constants and response helpers


 Setup

 1. install bash
npm install


 2. Configure environment
bash
cp .env.example .env

Fill in your Supabase project URL and keys from Supabase dashboard → Settings → API.

 3. Run the database migration
In Supabase dashboard → SQL Editor and run:

supabase/migrations/001_initial_schema.sql


 4. Create your first admin user
In Supabase dashboard → Authentication → Users → Add User:
- Email: `admin@example.com`
- Password: `admin123`

Then in SQL Editor:
sql
INSERT INTO users (id, email, full_name, role)
VALUES ('<paste-auth-user-id>', 'admin@example.com', 'Admin User', 'admin');


 5. Start the server
bash
npm run dev    development


---

 API Reference

 Auth
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/auth/login` | Public | Login, returns JWT token |
| POST | `/api/auth/logout` | Any | Logout |

Login example
json
POST /api/auth/login
{
  "email": "admin@example.com",
  "password": "admin123"
}


Response:
json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "eyJhbGci...",
    "user": {
      "id": "uuid",
      "email": "admin@example.com",
      "role": "admin",
      "status": "active"
    }
  }
}


---

 Users (Admin only)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users` | List all users |
| GET | `/api/users/:id` | Get single user |
| POST | `/api/users` | Create user |
| PATCH | `/api/users/:id` | Update name or role |
| PATCH | `/api/users/:id/status` | Activate or deactivate |

Create user example:
json
POST /api/users
{
  "email": "analyst@example.com",
  "password": "analyst123",
  "full_name": "Test Analyst",
  "role": "analyst"
}


---

 Financial Records
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/records` | All | List records |
| GET | `/api/records/:id` | All | Get single record |
| POST | `/api/records` | Admin | Create record |
| PATCH | `/api/records/:id` | Admin | Update record |
| DELETE | `/api/records/:id` | Admin | Soft delete record |

Query filters for GET /api/records:

type=income
category=salary
from=2024-01-01
to=2024-12-31


Create record example:
json
POST /api/records
{
  "amount": 5000,
  "type": "income",
  "category": "salary",
  "record_date": "2024-01-15",
  "notes": "January salary"
}


---

 Dashboard
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/dashboard/summary` | All | Total income, expenses, net balance |
| GET | `/api/dashboard/recent` | All | Last 10 records |
| GET | `/api/dashboard/by-category` | Analyst, Admin | Category wise totals |
| GET | `/api/dashboard/trends` | Analyst, Admin | Monthly or weekly trends |

Trends query:

?period=monthly
?period=weekly


Summary response example:
json
{
  "success": true,
  "data": {
    "total_income": 10000,
    "total_expenses": 3000,
    "net_balance": 7000,
    "record_count": 5
  }
}


---

 Role Permissions

| Action | Viewer | Analyst | Admin |
|--------|--------|---------|-------|
| View own records | yes | yes | yes |
| View all records | No| yes | yes |
| Create / Update / Delete records | No| No| yes |
| Dashboard summary and recent | yes | yes | yes |
| Category breakdown and trends | No| yes | yes |
| Manage users | No| No| yes |

---

 Authentication

All protected routes require a Bearer token in the Authorization header:

Authorization: Bearer eyJhbGci...


Tokens are issued by Supabase Auth on login and expire after 1 hour.

---

 Error Responses

All errors follow a consistent format:
json
{
  "success": false,
  "message": "Error description",
  "errors": ["field specific errors if any"]
}


| Status Code | Meaning |
|-------------|---------|
| 200 | Success |
| 201 | Created |
| 401 | Unauthorized - missing or invalid token |
| 403 | Forbidden - insufficient role permissions |
| 404 | Resource not found |
| 422 | Validation error |
| 500 | Internal server error |

---

 Assumptions and Tradeoffs

- Soft delete: Records are never physically removed. `is_deleted = true` hides them from all queries. This preserves data history.
- Role stored in users table: Not in the JWT claim. This means role changes take effect immediately on the next request without requiring re-login.
- Aggregations in application code: Dashboard totals are computed in JS rather than SQL for simplicity and readability.
- Admin creates records: Only admins can create financial records. Analysts are read-only by design to keep financial data controlled.
- Two Supabase clients: A public client for auth operations and an admin client with service role key for database operations. The service role key is never exposed to clients.
- No pagination: Omitted for simplicity. Can be added by appending `.range(offset, offset + limit)` to Supabase queries.
