import Fastify from "fastify";
import cors from "@fastify/cors";
import helmet from "@fastify/helmet";
import rateLimit from "@fastify/rate-limit";
import { loadEnv } from "./config/env.js";
import { NewsService } from "./modules/news/news.service.js";
import { NewsController } from "./modules/news/news.controller.js";
import { AppError } from "./shared/errors.js";

const env = loadEnv();

const app = Fastify({
  logger: {
    level: env.NODE_ENV === "production" ? "info" : "debug",
  },
});

// Middleware & Plugins
await app.register(helmet);
await app.register(cors, {
  origin: ["http://localhost:5500", "http://127.0.0.1:5500"],
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
}); // Restrict properly in production
await app.register(rateLimit, { max: 100, timeWindow: "1 minute" });

// Dependency Injection Setup
const newsService = new NewsService(env);
const newsController = new NewsController(newsService);

// Routes
app.get("/api/v1/news/everything", (req, reply) =>
  newsController.getEverythingHandler(req, reply),
);

app.get("/health", async () => ({
  status: "ok",
  timestamp: new Date().toISOString(),
}));

// Global Error Handler
app.setErrorHandler((error, _req, reply) => {
  app.log.error(error);

  if (error instanceof AppError) {
    return reply.status(error.statusCode).send({
      status: "error",
      code: error.code,
      message: error.message,
    });
  }

  return reply.status(500).send({
    status: "error",
    code: "INTERNAL_SERVER_ERROR",
    message: "An unexpected error occurred",
  });
});

// Graceful Shutdown
const start = async () => {
  try {
    await app.listen({ port: env.PORT, host: env.HOST });
    app.log.info(`Server listening on ${env.HOST}:${env.PORT}`);
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
};

const shutdown = async () => {
  app.log.info("Shutting down server gracefully...");
  await app.close();
  process.exit(0);
};

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

start();
