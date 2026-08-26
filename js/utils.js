/**
 * General Utilities Module
 */
const Utils = {
  /**
   * Format ISO Date string into ID Human Readable format
   */
  formatDate(dateString) {
    if (!dateString) return "";
    const date = new Date(dateString);
    return new Intl.DateTimeFormat("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(date);
  },

  /**
   * Format relative time (e.g. "2 jam yang lalu")
   */
  formatRelativeTime(dateString) {
    if (!dateString) return "";
    const date = new Date(dateString);
    const now = new Date();
    const diffInSeconds = Math.floor((now - date) / 1000);

    if (diffInSeconds < 60) return "Baru saja";
    if (diffInSeconds < 3600)
      return `${Math.floor(diffInSeconds / 60)} menit lalu`;
    if (diffInSeconds < 86400)
      return `${Math.floor(diffInSeconds / 3600)} jam lalu`;
    if (diffInSeconds < 604800)
      return `${Math.floor(diffInSeconds / 86400)} hari lalu`;
    return this.formatDate(dateString);
  },

  /**
   * Sanitize String for Safe HTML Rendering
   */
  escapeHTML(str) {
    if (!str) return "";
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  },

  /**
   * Truncate text cleanly with ellipsis
   */
  truncateText(text, maxLength = 120) {
    if (!text || text.length <= maxLength) return text;
    return text.substring(0, maxLength).trim() + "...";
  },

  /**
   * Get Query Parameter from current URL
   */
  getQueryParam(param) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(param);
  },

  /**
   * Generate Slug from string
   */
  generateSlug(text) {
    return text
      .toString()
      .toLowerCase()
      .trim()
      .replace(/\s+/g, "-")
      .replace(/[^\w\-]+/g, "")
      .replace(/\-\-+/g, "-");
  },

  /**
   * Estimate Reading Time
   */
  calculateReadTime(text) {
    if (!text) return "1 min baca";
    const wordsPerMinute = 200;
    const words = text.trim().split(/\s+/).length;
    const minutes = Math.ceil(words / wordsPerMinute);
    return `${minutes} min baca`;
  },

  /**
   * Debounce Execution
   */
  debounce(func, wait = CONFIG.DEBOUNCE_DELAY) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  },

  /**
   * Bookmark Storage Helpers
   */
  getBookmarks() {
    try {
      return (
        JSON.parse(localStorage.getItem(CONFIG.STORAGE_KEYS.BOOKMARKS)) || []
      );
    } catch {
      return [];
    }
  },

  toggleBookmark(article) {
    const bookmarks = this.getBookmarks();
    const index = bookmarks.findIndex((b) => b.id === article.id);
    let isSaved = false;

    if (index > -1) {
      bookmarks.splice(index, 1);
    } else {
      bookmarks.push(article);
      isSaved = true;
    }

    localStorage.setItem(
      CONFIG.STORAGE_KEYS.BOOKMARKS,
      JSON.stringify(bookmarks),
    );
    return isSaved;
  },

  isBookmarked(id) {
    const bookmarks = this.getBookmarks();
    return bookmarks.some((b) => b.id === id);
  },

  /**
   * Safe Image Fallback Handler
   */
  handleImageError(imgElement) {
    imgElement.onerror = null;
    imgElement.src =
      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='450' viewBox='0 0 800 450'%3E%3Crect width='100%25' height='100%25' fill='%231f2937'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%236b7280' font-family='sans-serif' font-size='20'%3EGambar Tidak Tersedia%3C/text%3E%3C/svg%3E";
  },
};
