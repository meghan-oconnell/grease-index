import pg from "pg";

const db =
  process.env.ENVIRONMENT === "dev"
    ? new pg.Client(process.env.DATABASE_URL)
    : new pg.Client({
        connectionString: process.env.DATABASE_URL,
        ssl: {
          rejectUnauthorized: false,
        },
      });
export default db;
