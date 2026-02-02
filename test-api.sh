#!/bin/bash

# Test script for the SST API
# Usage: ./test-api.sh <API_URL>

if [ -z "$1" ]; then
    echo "Usage: ./test-api.sh <API_URL>"
    echo "Example: ./test-api.sh https://abc123.execute-api.us-east-1.amazonaws.com"
    exit 1
fi

API_URL=$1

echo "Testing SST API at: $API_URL"
echo "================================"

# Test 1: Health check
echo -e "\n1. Testing health check (GET /)..."
curl -s "$API_URL/" | jq '.'

# Test 2: Create a user
echo -e "\n2. Creating a new user (POST /users)..."
CREATE_RESPONSE=$(curl -s -X POST "$API_URL/users" \
  -H "Content-Type: application/json" \
  -d '{"name": "John Doe", "email": "john.doe@example.com"}')
echo "$CREATE_RESPONSE" | jq '.'

# Extract user ID from response
USER_ID=$(echo "$CREATE_RESPONSE" | jq -r '.user.id')

# Test 3: List all users
echo -e "\n3. Listing all users (GET /users)..."
curl -s "$API_URL/users" | jq '.'

# Test 4: Get specific user
if [ ! -z "$USER_ID" ] && [ "$USER_ID" != "null" ]; then
    echo -e "\n4. Getting user by ID (GET /users/$USER_ID)..."
    curl -s "$API_URL/users/$USER_ID" | jq '.'
fi

echo -e "\n================================"
echo "Tests completed!"
