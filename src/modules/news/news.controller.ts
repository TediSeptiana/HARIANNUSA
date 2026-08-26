import { FastifyRequest, FastifyReply } from "fastify";
import { NewsService } from "./news.service.js";
import { NewsQuerySchema } from "./news.types.js";

export class NewsController {
  constructor(private readonly newsService: NewsService) {}

  async getEverythingHandler(
    req: FastifyRequest,
    reply: FastifyReply,
  ): Promise<void> {
    const parseResult = NewsQuerySchema.safeParse(req.query);

    if (!parseResult.success) {
      return reply.status(400).send({
        status: "error",
        code: "VALIDATION_ERROR",
        errors: parseResult.error.flatten(),
      });
    }

    const data = await this.newsService.getEverything(parseResult.data);
    return reply.status(200).send(data);
  }
}
