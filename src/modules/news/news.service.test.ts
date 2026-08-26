import { describe, it, expect, vi, beforeEach } from "vitest";
import { NewsService } from "./news.service.js";
import * as undici from "undici";

vi.mock("undici", () => ({
  request: vi.fn(),
}));

describe("NewsService", () => {
  const mockEnv = {
    NODE_ENV: "test" as const,
    PORT: 3000,
    HOST: "0.0.0.0",
    NEWS_API_KEY: "test-api-key",
    NEWS_API_BASE_URL: "https://newsapi.org/v2",
  };

  let service: NewsService;

  beforeEach(() => {
    service = new NewsService(mockEnv);
    vi.clearAllMocks();
  });

  it("should construct valid query params and return articles", async () => {
    const mockResponse = {
      status: "ok",
      totalResults: 1,
      articles: [
        {
          source: { id: null, name: "MacRumors" },
          author: "Joe",
          title: "Bitcoin Test",
          description: "Desc",
          url: "https://example.com",
          urlToImage: null,
          publishedAt: "2026-08-26T00:00:00Z",
          content: "Content",
        },
      ],
    };

    vi.mocked(undici.request).mockResolvedValueOnce({
      statusCode: 200,
      body: { json: async () => mockResponse },
    } as never);

    const result = await service.getEverything({
      q: "bitcoin",
      sortBy: "publishedAt",
      pageSize: 100,
      page: 1,
    });

    expect(result).toEqual(mockResponse);
    expect(undici.request).toHaveBeenCalledOnce();
  });
});
