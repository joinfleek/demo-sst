import { APIGatewayProxyHandlerV2 } from "aws-lambda";
import { getDb, initializeDatabase } from "../lib/db";

// List all users
export const list: APIGatewayProxyHandlerV2 = async () => {
  try {
    await initializeDatabase();
    const db = getDb();

    const result = await db.query(
      "SELECT id, name, email, created_at FROM users ORDER BY created_at DESC"
    );

    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        users: result.rows,
        count: result.rowCount,
      }),
    };
  } catch (error) {
    console.error("Error listing users:", error);
    return {
      statusCode: 500,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        error: "Failed to list users",
        message: error instanceof Error ? error.message : "Unknown error",
      }),
    };
  }
};

// Create a new user
export const create: APIGatewayProxyHandlerV2 = async (event) => {
  try {
    await initializeDatabase();
    const db = getDb();

    if (!event.body) {
      return {
        statusCode: 400,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          error: "Request body is required",
        }),
      };
    }

    const { name, email } = JSON.parse(event.body);

    if (!name || !email) {
      return {
        statusCode: 400,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          error: "Name and email are required",
        }),
      };
    }

    const result = await db.query(
      "INSERT INTO users (name, email) VALUES ($1, $2) RETURNING id, name, email, created_at",
      [name, email]
    );

    return {
      statusCode: 201,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        user: result.rows[0],
      }),
    };
  } catch (error) {
    console.error("Error creating user:", error);

    // Check for unique constraint violation
    if (error instanceof Error && error.message.includes("duplicate key")) {
      return {
        statusCode: 409,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          error: "User with this email already exists",
        }),
      };
    }

    return {
      statusCode: 500,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        error: "Failed to create user",
        message: error instanceof Error ? error.message : "Unknown error",
      }),
    };
  }
};

// Get a user by ID
export const get: APIGatewayProxyHandlerV2 = async (event) => {
  try {
    await initializeDatabase();
    const db = getDb();

    const userId = event.pathParameters?.id;

    if (!userId) {
      return {
        statusCode: 400,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          error: "User ID is required",
        }),
      };
    }

    const result = await db.query(
      "SELECT id, name, email, created_at FROM users WHERE id = $1",
      [userId]
    );

    if (result.rowCount === 0) {
      return {
        statusCode: 404,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          error: "User not found",
        }),
      };
    }

    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        user: result.rows[0],
      }),
    };
  } catch (error) {
    console.error("Error getting user:", error);
    return {
      statusCode: 500,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        error: "Failed to get user",
        message: error instanceof Error ? error.message : "Unknown error",
      }),
    };
  }
};
