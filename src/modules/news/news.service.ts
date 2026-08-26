import { request } from "undici";
import { Env } from "../../config/env.js";
import { ExternalApiError, AppError } from "../../shared/errors.js";
import { NewsQuery, NewsApiResponse } from "./news.types.js";

export class NewsService {
  constructor(private readonly env: Env) {}

  async getEverything(query: NewsQuery): Promise<NewsApiResponse> {
    const url = new URL(`${this.env.NEWS_API_BASE_URL}/everything`);

    Object.entries(query).forEach(([key, value]) => {
      if (value !== undefined) {
        if (Array.isArray(value)) {
          url.searchParams.append(key, value.join(","));
        } else {
          url.searchParams.append(key, String(value));
        }
      }
    });

    try {
      const { statusCode, body } = await request(url.toString(), {
        method: "GET",
        headers: {
          "X-Api-Key": this.env.NEWS_API_KEY,
          "User-Agent": "NewsService-NodeBackend",
        },
      });

      const responseData = (await body.json()) as NewsApiResponse;

      if (statusCode !== 200 || responseData.status === "error") {
        throw new ExternalApiError(
          statusCode >= 400 && statusCode < 500 ? statusCode : 502,
          responseData.message ||
            "Error communicating with external News Provider",
        );
      }

      return responseData;
    } catch (error) {
      if (error instanceof AppError) throw error;
      throw new ExternalApiError(
        500,
        "Failed to fetch news data due to an internal I/O error",
      );
    }
  }
}
