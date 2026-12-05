
# Customer Management API & Database Automation Framework

A hands-on QA automation project built with Node.js, Express.js, PostgreSQL, Postman, and Newman.

The project demonstrates REST API development, database integration, positive and negative API testing, and data-driven test execution.

## Tech Stack

- JavaScript (Node.js)
- Express.js
- PostgreSQL
- Postman
- Newman
- DBeaver

## Features

- REST API connected to PostgreSQL
- Retrieve all customers or a customer by ID
- Create new customers
- Request validation and error handling
- Positive and negative API tests
- Data-driven testing using JSON files
- Automated test execution with Newman

## Project Structure

```text
playwright-api-db-automation-framework/
├── testData/
│   └── missingFields.json
├── .env.example
├── .gitignore
├── database.js
├── dbTest.js
├── server.js
├── customer-management.postman_collection.json
├── package.json
├── package-lock.json
└── README.md
```

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure PostgreSQL

Create a PostgreSQL database named `customer_management_db` and a `customers` table:

```sql
CREATE TABLE customers (
    id SERIAL PRIMARY KEY,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL
);
```

### 3. Configure environment variables

Copy `.env.example` to `.env` and update the database credentials.

### 4. Start the API server

```bash
node server.js
```

The API runs at `http://localhost:3000`.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /customers | Retrieve all customers |
| GET | /customers/:id | Retrieve customer by ID |
| POST | /customers | Create a customer |

## Automated API Testing

Run the data-driven negative tests:

```bash
npx newman run customer-management.postman_collection.json \
  --folder "POST - Missing Required Fields (400)" \
  --env-var "baseUrl=http://localhost:3000" \
  --iteration-data testData/missingFields.json
```

### Test Coverage

- Successful customer retrieval
- Invalid customer ID (400)
- Customer not found (404)
- Successful customer creation (201)
- Duplicate email validation (409)
- Missing required fields (400)
- Data-driven request body validation

## Latest Test Results

- 3 iterations
- 3 requests
- 9 assertions passed
- 0 failures

## Roadmap

- PUT and DELETE endpoints
- Playwright API automation tests
- API-to-database validation
- CI/CD integration with GitHub Actions
