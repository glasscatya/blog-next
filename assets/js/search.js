(function () {
  const searchModal = document.getElementById("search-modal");
  const searchInput = document.getElementById("search-input");
  const searchResults = document.getElementById("search-results");
  const searchOpen = document.getElementById("search-open");
  const searchCloseBtn = document.getElementById("search-close-btn");

  if (!searchModal || !searchInput || !searchResults) {
    return;
  }

  let fuseInstance = null;
  let loadingPromise = null;

  const renderMessage = (message) => {
    searchResults.innerHTML = `<div class="py-10 text-center text-sm" style="color: var(--text-muted);">${message}</div>`;
  };

  const loadIndex = async () => {
    if (fuseInstance) {
      return fuseInstance;
    }

    if (!window.Fuse) {
      renderMessage("Fuse.js 没有成功加载。");
      return null;
    }

    if (!loadingPromise) {
      const indexUrl = window.__AURA_SEARCH_INDEX__ || `${window.__AURA_BASE_URL__ || "/"}index.json`;

      loadingPromise = fetch(indexUrl)
        .then((response) => {
          if (!response.ok) {
            throw new Error(`Request failed with ${response.status}`);
          }

          return response.json();
        })
        .then((data) => {
          fuseInstance = new window.Fuse(data, {
            keys: ["title", "summary", "content", "tags"],
            threshold: 0.28,
            ignoreLocation: true,
            minMatchCharLength: 2
          });

          return fuseInstance;
        })
        .catch((error) => {
          console.error("Failed to load search index:", error);
          renderMessage("搜索索引加载失败，请稍后重试。");
          return null;
        });
    }

    return loadingPromise;
  };

  const openSearch = async () => {
    searchModal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
    searchInput.focus();
    await loadIndex();
  };

  const closeSearch = () => {
    searchModal.classList.add("hidden");
    document.body.style.overflow = "";
    searchInput.value = "";
    renderMessage("输入关键词开始搜索。");
  };

  const executeSearch = async (query) => {
    const keyword = query.trim();

    if (!keyword) {
      renderMessage("输入关键词开始搜索。");
      return;
    }

    const fuse = await loadIndex();

    if (!fuse) {
      return;
    }

    const results = fuse.search(keyword, { limit: 8 });

    if (!results.length) {
      renderMessage("没有找到匹配结果。");
      return;
    }

    searchResults.innerHTML = results.map(({ item }) => `
      <a href="${item.permalink}" class="search-result group">
        <h4 class="font-semibold tracking-tight transition" style="color: var(--text-main);">${item.title}</h4>
        <p class="mt-1 text-sm leading-6" style="color: var(--text-muted);">${item.summary || "暂无摘要"}</p>
      </a>
    `).join("");
  };

  if (searchOpen) {
    searchOpen.addEventListener("click", () => {
      void openSearch();
    });
  }

  if (searchCloseBtn) {
    searchCloseBtn.addEventListener("click", closeSearch);
  }

  searchModal.addEventListener("click", (event) => {
    if (event.target === searchModal) {
      closeSearch();
    }
  });

  searchResults.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      closeSearch();
    }
  });

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !searchModal.classList.contains("hidden")) {
      closeSearch();
    }

    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      void openSearch();
    }
  });

  searchInput.addEventListener("input", (event) => {
    void executeSearch(event.target.value);
  });
})();
