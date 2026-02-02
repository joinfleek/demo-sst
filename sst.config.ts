/// <reference path="./.sst/platform/config.d.ts" />

export default $config({
  app(input) {
    return {
      name: "demo-sst",
      removal: input?.stage === "production" ? "retain" : "remove",
      home: "aws",
    };
  },
  async run() {
    // Create RDS PostgreSQL database
    const vpc = new sst.aws.Vpc("MyVpc", {
      nat: "managed"
    });

    const rds = new sst.aws.Postgres("MyDatabase", {
      vpc,
      scaling: {
        min: "0.5 ACU",
        max: "4 ACU",
      },
    });

    // Create API
    const api = new sst.aws.ApiGatewayV2("MyApi", {
      transform: {
        route: {
          handler: {
            link: [rds],
            vpc,
          },
        },
      },
    });

    // Add API routes
    api.route("GET /", "packages/functions/src/handlers/health.handler");
    api.route("GET /db-info", "packages/functions/src/handlers/db-info.handler");
    api.route("GET /users", "packages/functions/src/handlers/users.list");
    api.route("POST /users", "packages/functions/src/handlers/users.create");
    api.route("GET /users/{id}", "packages/functions/src/handlers/users.get");

    return {
      api: api.url,
      database: {
        host: rds.host,
        port: rds.port,
        database: rds.database,
        username: rds.username,
      },
    };
  },
});
