import { z } from "zod";

export const NewsQuerySchema = z
  .object({
    q: z.string().min(1).max(500).optional(),
    searchIn: z
      .string()
      .transform((val) => val.split(","))
      .pipe(z.array(z.enum(["title", "description", "content"])))
      .optional(),
    sources: z.string().optional(),
    domains: z.string().optional(),
    excludeDomains: z.string().optional(),
    from: z
      .string()
      .datetime({ offset: true })
      .or(z.string().regex(/^\d{4}-\d{2}-\d{2}$/))
      .optional(),
    to: z
      .string()
      .datetime({ offset: true })
      .or(z.string().regex(/^\d{4}-\d{2}-\d{2}$/))
      .optional(),
    language: z
      .enum([
        "ar",
        "de",
        "en",
        "es",
        "fr",
        "he",
        "it",
        "nl",
        "no",
        "pt",
        "ru",
        "sv",
        "ud",
        "zh",
      ])
      .optional(),
    sortBy: z
      .enum(["relevancy", "popularity", "publishedAt"])
      .default("publishedAt"),
    pageSize: z.coerce.number().int().min(1).max(100).default(100),
    page: z.coerce.number().int().min(1).default(1),
  })
  .refine((data) => data.q || data.sources || data.domains, {
    message: "At least one of 'q', 'sources', or 'domains' must be provided.",
  });

export type NewsQuery = z.infer<typeof NewsQuerySchema>;

export interface NewsArticle {
  source: {
    id: string | null;
    name: string;
  };
  author: string | null;
  title: string;
  description: string | null;
  url: string;
  urlToImage: string | null;
  publishedAt: string;
  content: string | null;
}

export interface NewsApiResponse {
  status: "ok" | "error";
  totalResults?: number;
  articles?: NewsArticle[];
  code?: string;
  message?: string;
}
