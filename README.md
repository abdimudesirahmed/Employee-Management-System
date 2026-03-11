# Employee Management System

A simple full-stack employee management app: **ASP.NET Core 8 Web API** + **Angular 17**.

## Features

- List all employees
- Add new employee
- Edit employee
- Delete employee
- In-memory storage (no database required)

## Run the project

### 1. Backend (API)

```bash
cd EmployeeApi
dotnet run
```

API runs at **http://localhost:5000** (or the port shown in the terminal).  
Swagger UI: http://localhost:5000/swagger

### 2. Frontend (Angular)

```bash
cd EmployeeApp
npm install
npm start
```

App runs at **http://localhost:4200**.  
Make sure the API is running so the app can load and save data.

## Project structure

- **EmployeeApi/** – ASP.NET Core Web API
  - `Models/Employee.cs` – employee model
  - `Services/` – in-memory repository
  - `Controllers/EmployeesController.cs` – CRUD endpoints
- **EmployeeApp/** – Angular SPA
  - `src/app/employees/` – list and form components
  - `src/app/services/employee.service.ts` – HTTP client for API

## API base URL

The Angular app calls **http://localhost:5000/api/employees**.  
If your API uses another port, set it in `EmployeeApp/src/app/services/employee.service.ts` (constant `API`).
