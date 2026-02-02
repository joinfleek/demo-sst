import { APIGatewayProxyHandlerV2 } from "aws-lambda";
import { getConnectionDetails } from "../lib/db";

export const handler: APIGatewayProxyHandlerV2 = async () => {
  try {
    const connectionDetails = getConnectionDetails();

    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        database: connectionDetails,
        connectionString: `postgresql://${connectionDetails.username}:${connectionDetails.password}@${connectionDetails.host}:${connectionDetails.port}/${connectionDetails.database}?sslmode=require`,
      }),
    };
  } catch (error) {
    return {
      statusCode: 500,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        error: "Failed to get database info",
        message: error instanceof Error ? error.message : "Unknown error",
      }),
    };
  }
};
