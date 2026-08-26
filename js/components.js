/**
 * Reusable Vanilla UI Components
 */
const Components = {
  /**
   * Skeleton Loading State Card
   */
  renderSkeletonCard() {
    return `
            <div class="skeleton-card animate-pulse border-b border-gray-200 dark:border-gray-800 pb-6">
                <div class="bg-gray-300 dark:bg-gray-800 h-48 rounded-lg mb-4 w-full"></div>
                <div class="h-4 bg-gray-300 dark:bg-gray-800 rounded w-1/4 mb-2"></div>
                <div class="h-6 bg-gray-300 dark:bg-gray-800 rounded w-full mb-2"></div>
                <div class="h-6 bg-gray-300 dark:bg-gray-800 rounded w-2/3 mb-4"></div>
                <div class="h-3 bg-gray-300 dark:bg-gray-800 rounded w-1/3"></div>
            </div>
        `;
  },

  /**
   * Hero / Featured Top Article
   */
  renderHeroArticle(article) {
    return `
            <article class="hero-card group relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center reveal-on-scroll">
                <div class="lg:col-span-8 overflow-hidden rounded-xl bg-gray-100 dark:bg-gray-900 aspect-[16/9] relative">
                    <img 
                        src="${Utils.escapeHTML(article.image)}" 
                        alt="${Utils.escapeHTML(article.title)}"
                        loading="eager"
                        decoding="async"
                        onerror="Utils.handleImageError(this)"
                        class="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <span class="absolute top-4 left-4 bg-red-600 text-white text-xs font-bold uppercase tracking-widest px-3 py-1 rounded">
                        ${Utils.escapeHTML(article.category)}
                    </span>
                </div>
                <div class="lg:col-span-4 flex flex-col justify-center">
                    <div class="flex items-center gap-2 text-xs font-semibold text-gray-500 dark:text-gray-400 mb-3">
                        <span>${Utils.escapeHTML(article.source)}</span>
                        <span>•</span>
                        <time datetime="${article.publishedAt}">${Utils.formatRelativeTime(article.publishedAt)}</time>
                    </div>
                    <h2 class="font-serif text-3xl lg:text-4xl font-bold leading-tight mb-4 group-hover:text-red-600 transition-colors">
                        <a href="article.html?id=${encodeURIComponent(article.id)}" class="focus:outline-none">
                            ${Utils.escapeHTML(article.title)}
                        </a>
                    </h2>
                    <p class="text-gray-600 dark:text-gray-300 text-base leading-relaxed mb-6">
                        ${Utils.escapeHTML(Utils.truncateText(article.description, 160))}
                    </p>
                    <div class="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-gray-800">
                        <span class="text-xs font-medium text-gray-500">${article.readTime}</span>
                        <a href="article.html?id=${encodeURIComponent(article.id)}" class="inline-flex items-center text-sm font-semibold text-red-600 hover:text-red-700">
                            Baca Selengkapnya 
                            <svg class="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
                        </a>
                    </div>
                </div>
            </article>
        `;
  },

  /**
   * Standard News Card Component
   */
  renderNewsCard(article) {
    return `
            <article class="news-card group flex flex-col h-full bg-transparent reveal-on-scroll">
                <div class="overflow-hidden rounded-lg bg-gray-100 dark:bg-gray-800 aspect-[16/10] mb-4 relative">
                    <img 
                        src="${Utils.escapeHTML(article.image)}" 
                        alt="${Utils.escapeHTML(article.title)}"
                        loading="lazy"
                        decoding="async"
                        onerror="Utils.handleImageError(this)"
                        class="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <span class="absolute top-3 left-3 bg-gray-900/80 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded">
                        ${Utils.escapeHTML(article.category)}
                    </span>
                </div>
                <div class="flex flex-col flex-grow">
                    <div class="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400 mb-2">
                        <span class="font-medium text-gray-700 dark:text-gray-300">${Utils.escapeHTML(article.source)}</span>
                        <span>•</span>
                        <time datetime="${article.publishedAt}">${Utils.formatRelativeTime(article.publishedAt)}</time>
                    </div>
                    <h3 class="font-serif text-xl font-bold leading-snug mb-2 group-hover:text-red-600 transition-colors">
                        <a href="article.html?id=${encodeURIComponent(article.id)}">
                            ${Utils.escapeHTML(article.title)}
                        </a>
                    </h3>
                    <p class="text-sm text-gray-600 dark:text-gray-400 line-clamp-2 mb-4 flex-grow">
                        ${Utils.escapeHTML(article.description)}
                    </p>
                    <div class="text-xs text-gray-400 mt-auto pt-2 border-t border-gray-100 dark:border-gray-800 flex justify-between items-center">
                        <span>${article.readTime}</span>
                    </div>
                </div>
            </article>
        `;
  },

  /**
   * Compact Item for Trending Sidebar
   */
  renderTrendingItem(article, index) {
    return `
            <article class="flex items-start gap-4 pb-4 border-b border-gray-100 dark:border-gray-800 group">
                <span class="font-serif text-3xl font-bold text-gray-300 dark:text-gray-700 group-hover:text-red-600 transition-colors leading-none">
                    0${index + 1}
                </span>
                <div>
                    <span class="text-[10px] font-bold uppercase text-red-600 tracking-wider mb-1 block">
                        ${Utils.escapeHTML(article.category)}
                    </span>
                    <h4 class="font-sans font-semibold text-sm leading-snug group-hover:underline">
                        <a href="article.html?id=${encodeURIComponent(article.id)}">
                            ${Utils.escapeHTML(article.title)}
                        </a>
                    </h4>
                    <span class="text-[11px] text-gray-400 mt-1 block">${Utils.formatRelativeTime(article.publishedAt)}</span>
                </div>
            </article>
        `;
  },

  /**
   * UI Error State
   */
  renderErrorState(message, retryCallbackName) {
    return `
            <div class="col-span-full py-16 text-center">
                <div class="inline-flex items-center justify-center w-12 h-12 rounded-full bg-red-100 dark:bg-red-900/30 text-red-600 mb-4">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>
                </div>
                <h3 class="text-lg font-bold mb-2">Gagal Memuat Berita</h3>
                <p class="text-sm text-gray-500 mb-6 max-w-md mx-auto">${Utils.escapeHTML(message || "Terjadi kesalahan saat mengambil data dari server.")}</p>
                <button onclick="${retryCallbackName}()" class="px-5 py-2.5 bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 text-sm font-medium rounded-lg hover:bg-red-600 dark:hover:bg-red-600 dark:hover:text-white transition-colors">
                    Coba Lagi
                </button>
            </div>
        `;
  },

  /**
   * UI Empty State
   */
  renderEmptyState(message) {
    return `
            <div class="col-span-full py-16 text-center">
                <p class="text-gray-500 text-base">${Utils.escapeHTML(message || "Tidak ada berita ditemukan.")}</p>
            </div>
        `;
  },
};
