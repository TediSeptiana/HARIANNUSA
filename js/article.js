/**
 * Article Page Controller & Storytelling Logic
 */
const ArticleController = {
  async init() {
    const id = Utils.getQueryParam("id");
    if (!id) {
      window.location.href = "index.html";
      return;
    }

    this.setupReadingProgress();
    await this.loadArticle(id);
  },

  async loadArticle(id) {
    const container = document.getElementById("article-container");
    try {
      const article = await ApiService.getArticleById(id);
      document.title = `${article.title} — HARIAN NUSA`;

      container.innerHTML = `
                <header class="mb-8">
                    <span class="text-xs font-bold uppercase text-red-600 tracking-wider mb-2 block">${Utils.escapeHTML(article.category)}</span>
                    <h1 class="font-serif text-3xl md:text-5xl font-bold leading-tight mb-4">${Utils.escapeHTML(article.title)}</h1>
                    <div class="flex items-center gap-4 text-xs text-gray-500 border-y border-gray-200 dark:border-gray-800 py-3">
                        <span class="font-semibold text-gray-800 dark:text-gray-200">${Utils.escapeHTML(article.author)}</span>
                        <span>•</span>
                        <time>${Utils.formatDate(article.publishedAt)}</time>
                        <span>•</span>
                        <span>${article.readTime}</span>
                    </div>
                </header>

                <div class="mb-8 rounded-xl overflow-hidden bg-gray-100 aspect-[16/9]">
                    <img src="${Utils.escapeHTML(article.image)}" alt="${Utils.escapeHTML(article.title)}" class="w-full h-full object-cover" onerror="Utils.handleImageError(this)"/>
                </div>

                <div class="prose dark:prose-invert font-serif text-lg leading-relaxed space-y-6">
                    <p class="font-bold text-xl leading-snug">${Utils.escapeHTML(article.description)}</p>
                    <p>${Utils.escapeHTML(article.content)}</p>
                    <blockquote class="border-l-4 border-red-600 pl-4 italic text-xl my-6">
                        "Jurnalistik adalah penyampaian fakta yang bermakna bagi publik."
                    </blockquote>
                </div>
            `;

      this.setupBookmarkButton(article);
    } catch (error) {
      container.innerHTML = Components.renderErrorState(
        error.message,
        "ArticleController.init",
      );
    }
  },

  setupReadingProgress() {
    const progressBar = document.getElementById("reading-progress");
    if (!progressBar) return;

    window.addEventListener(
      "scroll",
      () => {
        const totalHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        const progress = totalHeight > 0 ? window.scrollY / totalHeight : 0;
        progressBar.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`;
      },
      { passive: true },
    );
  },

  setupBookmarkButton(article) {
    const btn = document.getElementById("bookmark-btn");
    if (!btn) return;

    const updateState = () => {
      const saved = Utils.isBookmarked(article.id);
      btn.classList.toggle("text-red-600", saved);
    };

    updateState();
    btn.addEventListener("click", () => {
      Utils.toggleBookmark(article);
      updateState();
    });
  },
};

document.addEventListener("DOMContentLoaded", () => ArticleController.init());
