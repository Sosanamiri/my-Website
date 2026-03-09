(() => {
  const header = document.getElementById("site-header");
  const navToggle = document.getElementById("nav-toggle");
  const navList = document.getElementById("primary-navigation");
  const navLinks = navList ? Array.from(navList.querySelectorAll('a[href^="#"]')) : [];

  if (!header || !navList) return;
  navLinks.forEach((a) => {
    a.addEventListener("click", () => {
      if (navToggle) navToggle.checked = false;
      header.classList.remove("is-open");
    });
  });
 document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (navToggle) navToggle.checked = false;
      header.classList.remove("is-open");
    }
  });
   const sections = navLinks
    .map((a) => {
      const id = a.getAttribute("href")?.slice(1);
      return id ? document.getElementById(id) : null;
    })
    .filter(Boolean);
   const setActive = (id) => {
    navLinks.forEach((a) => {
      const match = a.getAttribute("href") === `#${id}`;
      a.classList.toggle("active", match);
      if (match) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
  };

  if ("IntersectionObserver" in window && sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => (b.intersectionRatio || 0) - (a.intersectionRatio || 0));
        if (visible[0]?.target?.id) setActive(visible[0].target.id);
      },
      {
        root: null,
        threshold: [0.2, 0.35, 0.5, 0.65],
        rootMargin: "-90px 0px -55% 0px",
      }
    );
   sections.forEach((s) => observer.observe(s));
  }


  const initial = window.location.hash?.slice(1);
  if (initial) setActive(initial);
})();

