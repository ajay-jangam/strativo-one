import { env } from "../../config/env.js";

export class HealthService {
  getHealth() {
    return {
      version: env.API_VERSION,
      environment: env.NODE_ENV,
      uptime: process.uptime(),
      timestamp: new Date().toISOString(),
    };
  }
}
