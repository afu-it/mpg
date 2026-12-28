const bar = document.getElementById("top-progress");

if (bar) {
  let hideTimer: number | undefined;

  const reset = () => {
    bar.style.transition = "none";
    bar.style.transform = "scaleX(0)";
    bar.style.opacity = "1";
  };

  const fadeOut = () => {
    bar.style.transition = "opacity 350ms ease-out";
    bar.style.opacity = "0";
    hideTimer = window.setTimeout(reset, 360);
  };

  const start = () => {
    window.clearTimeout(hideTimer);
    reset();
    void bar.offsetWidth; // commit the 0 state before animating
    requestAnimationFrame(() => {
      bar.style.transition = "transform 8000ms ease-out";
      bar.style.transform = "scaleX(0.9)";
    });
  };

  const sweepIn = () => {
    window.clearTimeout(hideTimer);
    reset();
    void bar.offsetWidth;
    requestAnimationFrame(() => {
      bar.style.transition = "transform 700ms ease-out";
      bar.style.transform = "scaleX(1)";
      hideTimer = window.setTimeout(fadeOut, 720);
    });
  };

  sweepIn();

  document.addEventListener("click", (e) => {
    if (e.defaultPrevented) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    const link = (e.target as HTMLElement)?.closest?.("a");
    if (!link) return;
    if (link.target === "_blank" || link.hasAttribute("download")) return;
    const href = link.getAttribute("href");
    if (!href || href.startsWith("#")) return;
    let url: URL;
    try {
      url = new URL(link.href, location.href);
    } catch {
      return;
    }
    if (url.origin !== location.origin) return;
    if (url.pathname === location.pathname) return;
    start();
  });

  window.addEventListener("pageshow", (e) => {
    if ((e as PageTransitionEvent).persisted) sweepIn();
  });
}
