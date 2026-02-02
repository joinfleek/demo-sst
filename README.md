# SST API with PostgreSQL

An API-only application built with SST (Serverless Stack) and PostgreSQL database.

## Features

- RESTful API using AWS API Gateway V2
- PostgreSQL database using AWS RDS with Aurora Serverless V2
- CRUD operations for users
- TypeScript support
- Automatic database initialization

## Project Structure

```
demo-sst/
├── sst.config.ts                      # SST infrastructure configuration
├── packages/
│   └── functions/
│       └── src/
│           ├── lib/
│           │   └── db.ts             # Database connection and utilities
│           └── handlers/
│               ├── health.ts         # Health check endpoint
│               └── users.ts          # User CRUD endpoints
```

## API Endpoints

- `GET /` - Health check
- `GET /users` - List all users
- `POST /users` - Create a new user
- `GET /users/{id}` - Get user by ID

## Prerequisites

- Node.js 18.x or later
- AWS CLI configured with credentials
- npm or yarn

## Installation

```bash
npm install
```

## Development

Start the development server:

```bash
npm run dev
```

This will:
1. Deploy your infrastructure to AWS
2. Start a local development environment
3. Watch for file changes and auto-reload

## Deployment

Deploy to production:

```bash
npm run deploy --stage production
```

## Usage Examples

### Health Check

```bash
curl https://your-api-url/
```

### Create a User

```bash
curl -X POST https://your-api-url/users \
  -H "Content-Type: application/json" \
  -d '{"name": "John Doe", "email": "john@example.com"}'
```

### List Users

```bash
curl https://your-api-url/users
```

### Get User by ID

```bash
curl https://your-api-url/users/1
```

## Database Schema

### Users Table

| Column | Type | Description |
|--------|------|-------------|
| id | SERIAL | Primary key |
| name | VARCHAR(255) | User's name |
| email | VARCHAR(255) | User's email (unique) |
| created_at | TIMESTAMP | Creation timestamp |

## Environment Variables

SST automatically manages database credentials and injects them as environment variables via the Resource bindings.

## Cleanup

Remove all deployed resources:

```bash
npm run remove
```

## Tech Stack

- **SST** - Infrastructure as Code framework
- **AWS API Gateway V2** - REST API
- **AWS RDS Aurora Serverless V2** - PostgreSQL database
- **AWS Lambda** - Serverless functions
- **TypeScript** - Type-safe development
- **node-postgres (pg)** - PostgreSQL client

## Notes

- The database is deployed in a VPC for security
- Aurora Serverless V2 scales automatically based on load (0.5 - 4 ACUs)
- Database tables are created automatically on first deployment
- SSL is enabled for database connections
