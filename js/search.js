/**
 * Dynamic Realtime Cancellable Search
 */
const SearchController = {
  abortController: null,

  init() {
    const input = document.getElementById("search-input");
    const query = Utils.getQueryParam("q");

    if (query && input) {
      input.value = query;
      this.executeSearch(query);
    }

    if (input) {
      input.addEventListener(
        "input",
        Utils.debounce((e) => {
          this.executeSearch(e.target.value.trim());
        }, 400),
      );
    }
  },

  async executeSearch(query) {
    const grid = document.getElementById("search-results-grid");
    const info = document.getElementById("search-results-info");

    if (!query) {
      grid.innerHTML = "";
      info.textContent = "";
      return;
    }

    if (this.abortController) {
      this.abortController.abort();
    }
    this.abortController = new AbortController();

    grid.innerHTML = Array(4).fill(Components.renderSkeletonCard()).join("");
    info.textContent = `Mencari berita untuk: "${query}"...`;

    try {
      const results = await ApiService.search(query, {
        signal: this.abortController.signal,
      });
      info.textContent = `Ditemukan ${results.length} hasil untuk "${query}"`;

      if (results.length === 0) {
        grid.innerHTML = Components.renderEmptyState(
          `Tidak ada berita untuk kata kunci "${query}"`,
        );
        return;
      }

      grid.innerHTML = results
        .map((a) => Components.renderNewsCard(a))
        .join("");
      MotionSystem.setupScrollObserver();
    } catch (error) {
      if (error.name !== "AbortError") {
        grid.innerHTML = Components.renderErrorState(error.message, () =>
          this.executeSearch(query),
        );
      }
    }
  },
};

document.addEventListener("DOMContentLoaded", () => SearchController.init());
