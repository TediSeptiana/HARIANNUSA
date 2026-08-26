/**
 * Category Archive View Controller
 */
const CategoryController = {
  async init() {
    const category = Utils.getQueryParam("c") || "nasional";
    const titleEl = document.getElementById("category-title");
    if (titleEl) titleEl.textContent = category;

    await this.loadCategoryNews(category);
  },

  async loadCategoryNews(category) {
    const grid = document.getElementById("category-grid");
    grid.innerHTML = Array(6).fill(Components.renderSkeletonCard()).join("");

    try {
      const articles = await ApiService.getByCategory(category);
      if (articles.length === 0) {
        grid.innerHTML = Components.renderEmptyState(
          "Belum ada berita untuk kategori ini.",
        );
        return;
      }
      grid.innerHTML = articles
        .map((a) => Components.renderNewsCard(a))
        .join("");
      MotionSystem.setupScrollObserver();
    } catch (error) {
      grid.innerHTML = Components.renderErrorState(error.message, () =>
        this.loadCategoryNews(category),
      );
    }
  },
};

document.addEventListener("DOMContentLoaded", () => CategoryController.init());
