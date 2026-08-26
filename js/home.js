/**
 * Homepage Orchestrator
 */
const HomeController = {
  async init() {
    this.renderSkeletons();
    await this.loadDashboardData();
  },

  renderSkeletons() {
    const grid = document.getElementById("latest-news-grid");
    if (grid) {
      grid.innerHTML = Array(4).fill(Components.renderSkeletonCard()).join("");
    }
  },

  async loadDashboardData() {
    try {
      const articles = await ApiService.getTopHeadlines();

      if (!articles || articles.length === 0) {
        document.getElementById("hero-section").innerHTML =
          Components.renderEmptyState();
        return;
      }

      // Hero Highlight
      const heroArticle = articles[0];
      document.getElementById("hero-section").innerHTML =
        Components.renderHeroArticle(heroArticle);

      // Ticker items
      const tickerContainer = document.getElementById("breaking-ticker");
      if (tickerContainer) {
        tickerContainer.innerHTML = articles
          .slice(0, 5)
          .map(
            (a) =>
              `<span class="inline-block mr-12">• ${Utils.escapeHTML(a.title)}</span>`,
          )
          .join("");
      }

      // Latest Grid
      const latestGrid = document.getElementById("latest-news-grid");
      if (latestGrid) {
        latestGrid.innerHTML = articles
          .slice(1, 7)
          .map((a) => Components.renderNewsCard(a))
          .join("");
      }

      // Trending Sidebar
      const trendingContainer = document.getElementById("trending-container");
      if (trendingContainer) {
        trendingContainer.innerHTML = articles
          .slice(0, 5)
          .map((a, i) => Components.renderTrendingItem(a, i))
          .join("");
      }

      MotionSystem.setupScrollObserver();
    } catch (error) {
      document.getElementById("latest-news-grid").innerHTML =
        Components.renderErrorState(
          error.message,
          "HomeController.loadDashboardData",
        );
    }
  },
};

document.addEventListener("DOMContentLoaded", () => HomeController.init());
