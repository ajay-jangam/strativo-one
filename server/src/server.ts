import app from "./app.js";
import { env } from "./config/env.js";
import { logger } from "./config/logger.js";

const server = app.listen(env.PORT, () => {
  logger.info(
    `${env.APP_NAME} is running on port http://localhost:${env.PORT}`
  );
});

process.on("SIGINT", () => {
  logger.info("Shutting down server...");
  server.close(() => {
    logger.info("Server stopped successfully.");
    process.exit(0);
  });
});

process.on("SIGTERM", () => {
  logger.info("Shutting down server...");
  server.close(() => {
    logger.info("Server stopped successfully.");
    process.exit(0);
  });
});
