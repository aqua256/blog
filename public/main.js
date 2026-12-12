(() => {
  const root = document.documentElement;
  root.classList.remove("no-js");

  // 1. Theme switcher (compatible with previous site's localStorage "theme" key)
  const themeBtn = document.getElementById("theme-toggle");
  const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

  function getResolvedTheme() {
    return root.dataset.theme === "dark" ? "dark" : "light";
  }

  function syncThemeLabel() {
    if (!themeBtn) return;
    const isDark = getResolvedTheme() === "dark";
    const label = isDark ? "切换到浅色模式" : "切换到深色模式";
    themeBtn.setAttribute("aria-label", label);
    themeBtn.setAttribute("title", label);
  }

  function applyTheme(nextTheme, persist) {
    root.classList.add("theme-switching");
    root.dataset.theme = nextTheme;
    if (persist) {
      try {
        localStorage.setItem("theme", nextTheme);
      } catch {
        // Ignore storage errors in private mode
      }
    }
    syncThemeLabel();
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        root.classList.remove("theme-switching");
      });
    });
  }

  if (themeBtn) {
    syncThemeLabel();
    themeBtn.addEventListener("click", () => {
      const next = getResolvedTheme() === "dark" ? "light" : "dark";
      applyTheme(next, true);
    });
  }

  mediaQuery.addEventListener("change", (event) => {
    let saved = null;
    try {
      saved = localStorage.getItem("theme");
    } catch {
      saved = null;
    }
    if (saved !== "light" && saved !== "dark") {
      applyTheme(event.matches ? "dark" : "light", false);
    }
  });

  // 2. Fluid hover indicator for action links
  const fluidNav = document.querySelector("[data-fluid-nav]");
  if (fluidNav) {
    const indicator = document.createElement("span");
    indicator.className = "fluid-indicator";
    indicator.setAttribute("aria-hidden", "true");
    fluidNav.prepend(indicator);

    let isVisible = false;

    const moveTo = (target) => {
      const navRect = fluidNav.getBoundingClientRect();
      const itemRect = target.getBoundingClientRect();
      const x = itemRect.left - navRect.left;
      const y = itemRect.top - navRect.top;

      if (!isVisible) {
        indicator.style.transition = "opacity 120ms ease-out";
        indicator.style.transform = `translate(${x}px, ${y}px)`;
        indicator.style.width = `${itemRect.width}px`;
        indicator.style.height = `${itemRect.height}px`;
        requestAnimationFrame(() => {
          indicator.style.opacity = "1";
          indicator.style.transition = "";
        });
        isVisible = true;
      } else {
        indicator.style.transform = `translate(${x}px, ${y}px)`;
        indicator.style.width = `${itemRect.width}px`;
        indicator.style.height = `${itemRect.height}px`;
        indicator.style.opacity = "1";
      }
    };

    fluidNav.querySelectorAll(".action-item").forEach((item) => {
      item.addEventListener("pointerenter", () => moveTo(item));
      item.addEventListener("focus", () => moveTo(item));
    });

    const hideIndicator = () => {
      indicator.style.opacity = "0";
      isVisible = false;
    };

    fluidNav.addEventListener("pointerleave", hideIndicator);
    fluidNav.addEventListener("focusout", (event) => {
      if (!fluidNav.contains(event.relatedTarget)) {
        hideIndicator();
      }
    });
  }

  // 3. Quick copy email button
  const copyBtn = document.getElementById("copy-email-btn");
  if (copyBtn) {
    const email = copyBtn.dataset.email || "maix9527@gmail.com";
    const labelEl = copyBtn.querySelector("[data-copy-label]");
    const defaultText = labelEl ? labelEl.textContent : "复制邮箱";
    let resetTimer = null;

    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(email);
        copyBtn.dataset.copied = "true";
        if (labelEl) labelEl.textContent = "已复制邮箱";
        if (resetTimer) clearTimeout(resetTimer);
        resetTimer = setTimeout(() => {
          delete copyBtn.dataset.copied;
          if (labelEl) labelEl.textContent = defaultText;
        }, 2000);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  }

  // 4. Populate requested path on 404 page
  const pathEl = document.getElementById("requested-path");
  if (pathEl && window.location.pathname) {
    try {
      pathEl.textContent = decodeURIComponent(window.location.pathname);
    } catch {
      pathEl.textContent = window.location.pathname;
    }
  }

  // 5. Keep copyright year current
  const yearEl = document.getElementById("copyright-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
