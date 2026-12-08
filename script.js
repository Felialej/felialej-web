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
  window.addEventListener("pageshow", scheduleHeaderUpdate);
  menuButton.addEventListener("click", () => {
    setMenuOpen(menuButton.getAttribute("aria-expanded") !== "true");
  });

  menu.addEventListener("click", (event) => {
    const link = event.target.closest("a");
    if (!link) return;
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
