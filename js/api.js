/**
 * API Service Abstraction using Fetch API & AbortController
 */
const ApiService = {
  /**
   * Core Fetch wrapper with error handling and signal support
   */
  async request(endpoint, options = {}) {
    try {
      const response = await fetch(`${CONFIG.API_BASE_URL}${endpoint}`, {
        headers: {
          "Content-Type": "application/json",
          ...options.headers,
        },
        ...options,
      });

      if (!response.ok) {
        throw new Error(
          `HTTP Error ${response.status}: ${response.statusText}`,
        );
      }

      return await response.json();
    } catch (error) {
      if (error.name === "AbortError") {
        console.log(`[API] Request aborted: ${endpoint}`);
        throw error;
      }
      console.error(`[API Error] ${endpoint}:`, error);
      throw error;
    }
  },

  /**
   * API Response Normalizer to decouple UI from backend contract changes
   */
  normalizeArticle(rawArticle) {
    // TODO: SESUAIKAN DENGAN RESPONSE BACKEND SEBENARNYA JIKA STRUKTUR BERBEDA
    return {
      id:
        rawArticle.id ||
        rawArticle.url ||
        Utils.generateSlug(rawArticle.title || ""),
      title: rawArticle.title || "Judul Berita Tidak Tersedia",
      description:
        rawArticle.description ||
        rawArticle.content ||
        "Tidak ada ringkasan untuk artikel ini.",
      content: rawArticle.content || rawArticle.description || "",
      image:
        rawArticle.urlToImage ||
        rawArticle.image ||
        "assets/images/placeholder.webp",
      publishedAt: rawArticle.publishedAt || new Date().toISOString(),
      source: rawArticle.source?.name || rawArticle.source || "Redaksi Utama",
      author: rawArticle.author || "Tim Redaksi",
      category: rawArticle.category || "Umum",
      url: rawArticle.url || "#",
      readTime:
        rawArticle.readTime ||
        Utils.calculateReadTime(rawArticle.content || rawArticle.description),
    };
  },

  /**
   * Get Top Headlines / Multi-category General News
   */
  async getTopHeadlines(options = {}) {
    // TODO: SESUAIKAN DENGAN ENDPOINT BACKEND JIKA MENGGUNAKAN QUERY PARAMS LAIN
    const data = await this.request(`/everything?q=indonesia`, options);
    // Menangani format standar response { articles: [...] } atau array langsung
    const articles = Array.isArray(data) ? data : data.articles || [];
    return articles.map(this.normalizeArticle);
  },

  /**
   * Get News By Category
   */
  async getByCategory(category, options = {}) {
    const query = encodeURIComponent(category.toLowerCase());
    const data = await this.request(`/everything?q=${query}`, options);
    const articles = Array.isArray(data) ? data : data.articles || [];
    return articles.map(this.normalizeArticle);
  },

  /**
   * Search Articles with AbortSignal support
   */
  async search(query, options = {}) {
    const q = encodeURIComponent(query);
    const data = await this.request(`/everything?q=${q}`, options);
    const articles = Array.isArray(data) ? data : data.articles || [];
    return articles.map(this.normalizeArticle);
  },

  /**
   * Get Single Article Detail by ID
   */
  async getArticleById(id, options = {}) {
    try {
      const data = await this.request(`/${encodeURIComponent(id)}`, options);
      return this.normalizeArticle(data.article || data);
    } catch (error) {
      // Fallback untuk demo jika backend tidak memiliki endpoint single ID
      const headlines = await this.getTopHeadlines(options);
      return headlines.find((a) => a.id === id) || headlines[0];
    }
  },
};
