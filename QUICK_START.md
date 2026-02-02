# Quick Start Guide

## Prerequisites

1. **AWS Account**: You need an AWS account with appropriate permissions
2. **AWS CLI**: Install and configure with your credentials
   ```bash
   aws configure
   ```
3. **Node.js**: Version 18.x or later

## Step 1: Install Dependencies

```bash
npm install
```

## Step 2: Start Development

```bash
npm run dev
```

This command will:
- Deploy your infrastructure to AWS (first time may take 5-10 minutes)
- Create a VPC
- Deploy Aurora Serverless V2 PostgreSQL database
- Deploy API Gateway
- Deploy Lambda functions
- Provide you with an API URL

## Step 3: Get Your API URL

After deployment completes, you'll see output like:

```
✔ Complete
   MyApi: https://abc123xyz.execute-api.us-east-1.amazonaws.com
```

Copy this URL for testing.

## Step 4: Test Your API

### Option 1: Use the test script

```bash
./test-api.sh https://your-api-url.amazonaws.com
```

### Option 2: Manual testing with curl

**Health Check:**
```bash
curl https://your-api-url.amazonaws.com/
```

**Create User:**
```bash
curl -X POST https://your-api-url.amazonaws.com/users \
  -H "Content-Type: application/json" \
  -d '{"name": "Jane Smith", "email": "jane@example.com"}'
```

**List Users:**
```bash
curl https://your-api-url.amazonaws.com/users
```

**Get User by ID:**
```bash
curl https://your-api-url.amazonaws.com/users/1
```

## Step 5: Monitor and Debug

### View Logs

SST dev automatically shows logs in your terminal. You can also:

```bash
npm run console
```

This opens the SST console in your browser for:
- Viewing logs
- Monitoring Lambda functions
- Inspecting resources

### Common Issues

1. **AWS Credentials Not Found**
   ```bash
   aws configure
   # Enter your AWS Access Key ID and Secret Access Key
   ```

2. **Region Not Set**
   ```bash
   export AWS_REGION=us-east-1
   ```

3. **Timeout During Deployment**
   - RDS deployment can take 5-10 minutes
   - Be patient on first deployment
   - Subsequent deployments are much faster

## Step 6: Making Changes

1. Edit any file in `packages/functions/src/`
2. SST will automatically detect changes and redeploy
3. Test your changes immediately

## Step 7: Deploy to Production

```bash
npm run deploy --stage production
```

## Step 8: Cleanup

When you're done, remove all resources:

```bash
npm run remove
```

**Warning:** This will delete your database and all data!

## Architecture Overview

```
┌─────────────────────────────────────────────┐
│                                             │
│  Client (curl/Postman/Browser)             │
│                                             │
└──────────────────┬──────────────────────────┘
                   │
                   │ HTTPS
                   │
┌──────────────────▼──────────────────────────┐
│                                             │
│  AWS API Gateway V2                         │
│  (RESTful API)                             │
│                                             │
└──────────────────┬──────────────────────────┘
                   │
                   │ Invokes
                   │
┌──────────────────▼──────────────────────────┐
│                                             │
│  AWS Lambda Functions                       │
│  - Health Handler                           │
│  - Users Handlers (CRUD)                   │
│                                             │
└──────────────────┬──────────────────────────┘
                   │
                   │ Queries
                   │
┌──────────────────▼──────────────────────────┐
│                                             │
│  Aurora Serverless V2 (PostgreSQL)          │
│  - Auto-scaling (0.5-4 ACUs)               │
│  - In VPC for security                     │
│  - SSL enabled                             │
│                                             │
└─────────────────────────────────────────────┘
```

## Next Steps

1. **Add More Endpoints**: Create new handlers in `packages/functions/src/handlers/`
2. **Add More Tables**: Update `packages/functions/src/lib/db.ts`
3. **Add Authentication**: Integrate AWS Cognito or custom auth
4. **Add Validation**: Use libraries like Zod for request validation
5. **Add Tests**: Write unit and integration tests

## Useful Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development environment |
| `npm run build` | Build the project |
| `npm run deploy` | Deploy to AWS |
| `npm run console` | Open SST console |
| `npm run remove` | Remove all AWS resources |
| `npm run typecheck` | Check TypeScript types |

## Cost Estimation

With default settings:
- **API Gateway**: ~$1 per million requests
- **Lambda**: Free tier covers most development usage
- **Aurora Serverless V2**: ~$0.12 per ACU-hour (0.5 ACU minimum when active)
- **VPC/Networking**: Minimal costs

**Tip**: Use `npm run remove` when not actively developing to avoid idle database costs.
