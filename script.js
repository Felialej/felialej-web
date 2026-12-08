(() => {
  const header = document.querySelector("#site-header");
  const brand = document.querySelector(".header-brand");
  const menuButton = document.querySelector(".menu-toggle");
  const menu = document.querySelector("#site-menu");
  const playerButton = document.querySelector("#load-player");
  const player = document.querySelector("#spotify-player");
  const headerRevealOffset = 90;
  let scrollFrame = null;

  const updateHeader = () => {
    const scrolled = window.scrollY > headerRevealOffset;
    header.classList.toggle("is-scrolled", scrolled);
    brand.inert = !scrolled;
    brand.tabIndex = scrolled ? 0 : -1;
    if (scrolled) {
      brand.removeAttribute("aria-hidden");
    } else {
      brand.setAttribute("aria-hidden", "true");
    }
    scrollFrame = null;
  };

  const scheduleHeaderUpdate = () => {
    if (scrollFrame === null) scrollFrame = window.requestAnimationFrame(updateHeader);
  };

  const setMenuOpen = (open, restoreFocus = false) => {
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    menu.classList.toggle("is-open", open);
    menu.hidden = !open;
    if (restoreFocus) menuButton.focus();
  };

  menuButton.hidden = false;
  setMenuOpen(false);
  updateHeader();

  window.addEventListener("scroll", scheduleHeaderUpdate, { passive: true });
  const resetPageView = () => {
    const previousBehavior = document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = "auto";
    if (window.location.hash) {
      window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search);
    }
    setMenuOpen(false);
    window.scrollTo(0, 0);
    document.documentElement.style.scrollBehavior = previousBehavior;
    updateHeader();
  };

  window.addEventListener("pageshow", resetPageView);
  menuButton.addEventListener("click", () => {
    setMenuOpen(menuButton.getAttribute("aria-expanded") !== "true");
  });

  menu.addEventListener("click", (event) => {
    const link = event.target.closest("a");
    if (!link || event.defaultPrevented) return;
    setMenuOpen(false);
    const destination = document.querySelector(link.getAttribute("href"));
    if (destination?.hasAttribute("tabindex")) destination.focus({ preventScroll: true });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
      setMenuOpen(false, true);
    }
  });

  document.addEventListener("click", (event) => {
    if (!header.contains(event.target) && menuButton.getAttribute("aria-expanded") === "true") {
      setMenuOpen(false);
    }
  });

  const platformDialog = document.querySelector("#platform-picker");
  const platformTriggers = document.querySelectorAll("[data-platform-picker]");

  if (typeof platformDialog?.showModal === "function") {
    let platformScrollY = 0;
    let platformReturnFocus = null;
    let pointerStartedOutside = false;

    const isOutsidePlatformDialog = (event) => {
      const rect = platformDialog.getBoundingClientRect();
      return event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom;
    };

    const restorePlatformPage = () => {
      if (platformDialog.open || !document.body.classList.contains("platform-picker-open")) return;
      const previousBehavior = document.documentElement.style.scrollBehavior;
      document.documentElement.style.scrollBehavior = "auto";
      document.body.classList.remove("platform-picker-open");
      document.body.style.removeProperty("--modal-scroll-top");
      document.body.style.removeProperty("--modal-scrollbar-gap");
      window.scrollTo(0, platformScrollY);
      document.documentElement.style.scrollBehavior = previousBehavior;
      platformTriggers.forEach((button) => button.setAttribute("aria-expanded", "false"));
      updateHeader();
      platformReturnFocus?.focus({ preventScroll: true });
    };

    const closePlatformDialog = () => {
      platformDialog.close();
      restorePlatformPage();
    };

    platformTriggers.forEach((trigger) => {
      trigger.setAttribute("role", "button");
      trigger.setAttribute("aria-haspopup", "dialog");
      trigger.setAttribute("aria-controls", "platform-picker");
      trigger.setAttribute("aria-expanded", "false");
      trigger.addEventListener("click", (event) => {
        event.preventDefault();
        if (platformDialog.open) return;
        platformScrollY = window.scrollY;
        platformReturnFocus = menu.contains(trigger) ? menuButton : trigger;
        pointerStartedOutside = false;
        setMenuOpen(false);
        const scrollbarGap = window.innerWidth - document.documentElement.clientWidth;
        platformDialog.showModal();
        document.body.style.setProperty("--modal-scroll-top", `${-platformScrollY}px`);
        document.body.style.setProperty("--modal-scrollbar-gap", `${scrollbarGap}px`);
        document.body.classList.add("platform-picker-open");
        platformTriggers.forEach((button) => button.setAttribute("aria-expanded", "true"));
        platformDialog.querySelector(".platform-choice").focus({ preventScroll: true });
      });
      trigger.addEventListener("keydown", (event) => {
        if (event.key === " ") {
          event.preventDefault();
          trigger.click();
        }
      });
    });

    platformDialog.addEventListener("keydown", (event) => {
      if (event.key !== "Tab") return;
      const controls = platformDialog.querySelectorAll("button, a[href]");
      const first = controls[0];
      const last = controls[controls.length - 1];
      if ((event.shiftKey && document.activeElement === first) || (!event.shiftKey && document.activeElement === last)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      }
    });
    platformDialog.addEventListener("pointerdown", (event) => {
      pointerStartedOutside = isOutsidePlatformDialog(event);
    });

    platformDialog.addEventListener("click", (event) => {
      if (event.target.closest("[data-platform-close], .platform-choice") || (pointerStartedOutside && isOutsidePlatformDialog(event))) {
        closePlatformDialog();
      }
      pointerStartedOutside = false;
    });

    platformDialog.addEventListener("cancel", (event) => {
      event.preventDefault();
      closePlatformDialog();
    });

    platformDialog.addEventListener("close", restorePlatformPage);
    window.addEventListener("pagehide", closePlatformDialog);
  }

  playerButton.addEventListener("click", () => {
    if (player.querySelector("iframe")) return;
    const iframe = document.createElement("iframe");
    iframe.title = "Escucha a Felialej en Spotify";
    iframe.src = "https://open.spotify.com/embed/artist/2t1Gy01LImkqYBTwyTartn?utm_source=generator&theme=0";
    iframe.allow = "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture";
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    iframe.allowFullscreen = true;
    player.append(iframe);
    player.hidden = false;
    playerButton.hidden = true;
    document.querySelector("#player-status").textContent = "Reproductor de Spotify abierto. También puedes escuchar usando los enlaces a plataformas.";
    iframe.focus({ preventScroll: true });
  });
})();
