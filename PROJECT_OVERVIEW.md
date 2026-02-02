# Project Overview

## SST API with PostgreSQL - Complete Setup

This is a production-ready, API-only serverless application built with SST (Serverless Stack) and PostgreSQL.

## 📁 Project Structure

```
demo-sst/
├── .env.example                       # Environment variables template
├── .gitignore                         # Git ignore rules
├── README.md                          # Main documentation
├── QUICK_START.md                     # Quick start guide
├── PROJECT_OVERVIEW.md                # This file
├── package.json                       # Node.js dependencies and scripts
├── tsconfig.json                      # TypeScript configuration
├── sst.config.ts                      # SST infrastructure configuration
├── test-api.sh                        # API testing script
└── packages/
    └── functions/
        └── src/
            ├── lib/
            │   └── db.ts              # Database connection utilities
            └── handlers/
                ├── health.ts          # Health check endpoint
                └── users.ts           # User CRUD operations
```

## 🔧 Key Files Explained

### Infrastructure Configuration

**`sst.config.ts`**
- Defines AWS infrastructure as code
- Configures VPC, RDS PostgreSQL database, and API Gateway
- Links database resources to Lambda functions
- Defines API routes

### Database Layer

**`packages/functions/src/lib/db.ts`**
- PostgreSQL connection pool management
- Database initialization
- Creates users table on first run
- Handles SSL connection to RDS

### API Handlers

**`packages/functions/src/handlers/health.ts`**
- Simple health check endpoint
- Returns API status and timestamp

**`packages/functions/src/handlers/users.ts`**
- `list`: GET /users - Returns all users
- `create`: POST /users - Creates a new user
- `get`: GET /users/{id} - Returns user by ID
- Includes error handling and validation

## 🚀 Technology Stack

| Category | Technology | Purpose |
|----------|-----------|---------|
| Framework | SST 3.x | Infrastructure as Code |
| Runtime | Node.js 20.x | JavaScript runtime |
| Language | TypeScript | Type-safe development |
| API | AWS API Gateway V2 | HTTP API endpoints |
| Compute | AWS Lambda | Serverless functions |
| Database | Aurora Serverless V2 | PostgreSQL database |
| Client | node-postgres (pg) | Database driver |
| Network | AWS VPC | Isolated network |

## 🎯 Features

### ✅ Implemented

- [x] RESTful API with multiple endpoints
- [x] PostgreSQL database with auto-scaling
- [x] CRUD operations for users
- [x] Automatic database initialization
- [x] TypeScript for type safety
- [x] Error handling and validation
- [x] SSL database connections
- [x] VPC isolation for security
- [x] Development and production environments
- [x] Health check endpoint
- [x] Test script included

### 🔮 Potential Enhancements

- [ ] Authentication (Cognito, JWT)
- [ ] Request validation (Zod, Yup)
- [ ] Rate limiting
- [ ] CORS configuration
- [ ] Database migrations
- [ ] Unit and integration tests
- [ ] API documentation (OpenAPI/Swagger)
- [ ] Monitoring and alerting
- [ ] CI/CD pipeline
- [ ] Multiple database tables
- [ ] Pagination for list endpoints
- [ ] Soft deletes
- [ ] Audit logging

## 📊 Database Schema

### Users Table

```sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## 🔐 Security Features

1. **VPC Isolation**: Database runs in private subnet
2. **SSL/TLS**: Encrypted database connections
3. **IAM Roles**: Least privilege access for Lambda
4. **Secrets Management**: Credentials via AWS Secrets Manager
5. **No Hardcoded Secrets**: Environment variables via SST Resource bindings

## 📡 API Endpoints

### GET /
Health check endpoint

**Response:**
```json
{
  "status": "healthy",
  "timestamp": "2024-01-30T10:00:00.000Z",
  "message": "API is running successfully"
}
```

### GET /users
List all users

**Response:**
```json
{
  "users": [
    {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com",
      "created_at": "2024-01-30T10:00:00.000Z"
    }
  ],
  "count": 1
}
```

### POST /users
Create a new user

**Request Body:**
```json
{
  "name": "Jane Smith",
  "email": "jane@example.com"
}
```

**Response:**
```json
{
  "user": {
    "id": 2,
    "name": "Jane Smith",
    "email": "jane@example.com",
    "created_at": "2024-01-30T10:01:00.000Z"
  }
}
```

### GET /users/{id}
Get user by ID

**Response:**
```json
{
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "created_at": "2024-01-30T10:00:00.000Z"
  }
}
```

## 🛠️ NPM Scripts

```bash
npm run dev        # Start development environment
npm run build      # Build TypeScript code
npm run deploy     # Deploy to AWS
npm run console    # Open SST web console
npm run remove     # Delete all AWS resources
npm run typecheck  # Validate TypeScript
```

## 💰 Cost Considerations

### Development Environment (~$10-20/month)
- Aurora Serverless V2: ~$10-15/month (with sleep mode)
- API Gateway: Minimal (free tier)
- Lambda: Minimal (free tier)
- VPC: Free (NAT Gateway ~$32/month if using managed NAT)

### Production Environment (Variable)
- Scales based on usage
- Aurora auto-scales from 0.5 to 4 ACUs
- Pay per request for API Gateway
- Pay per execution for Lambda

**Cost Optimization Tips:**
1. Use `npm run remove` when not developing
2. Set appropriate Aurora scaling limits
3. Enable Aurora auto-pause for dev environments
4. Use AWS Cost Explorer to monitor

## 🔄 Development Workflow

1. **Start Development**: `npm run dev`
2. **Make Changes**: Edit files in `packages/functions/src/`
3. **Auto-Deploy**: SST watches and redeploys automatically
4. **Test**: Use curl or test-api.sh script
5. **View Logs**: Logs appear in terminal automatically
6. **Deploy to Production**: `npm run deploy --stage production`
7. **Cleanup**: `npm run remove` when done

## 📚 Learning Resources

- [SST Documentation](https://docs.sst.dev)
- [AWS Lambda Best Practices](https://docs.aws.amazon.com/lambda/latest/dg/best-practices.html)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [Aurora Serverless V2](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-serverless-v2.html)

## 🐛 Troubleshooting

### Common Issues

1. **AWS Credentials Error**
   ```bash
   aws configure
   ```

2. **Database Connection Timeout**
   - Check VPC security groups
   - Verify Lambda is in correct VPC subnets

3. **Deployment Failures**
   - Check AWS service quotas
   - Verify IAM permissions
   - Review CloudWatch logs

4. **High Costs**
   - Check Aurora isn't running when idle
   - Review NAT Gateway usage
   - Use `npm run remove` between dev sessions

## 📝 Notes

- First deployment takes 5-10 minutes (database creation)
- Subsequent deployments are much faster (30-60 seconds)
- Database is automatically backed up
- All resources are tagged with stage name
- Development stage uses `remove` strategy (deletes on cleanup)
- Production stage uses `retain` strategy (keeps database on cleanup)

## 🎓 Next Steps

1. Review the QUICK_START.md for deployment instructions
2. Run `npm run dev` to deploy your first version
3. Test the API using the test-api.sh script
4. Customize the handlers to add your own endpoints
5. Add more database tables as needed
6. Consider adding authentication
7. Set up monitoring and alerting

---

**Created with SST 3.x** | **Built for AWS** | **TypeScript Ready**
