(() => {
  "use strict";

  const doc = document;
  const body = doc.body;
  const header = doc.querySelector("[data-header]");
  const navLinks = [...doc.querySelectorAll("[data-nav]")];
  const sections = navLinks
    .map((link) => doc.getElementById(link.dataset.nav))
    .filter(Boolean);
  const hasSectionSpy = sections.length > 0;
  const menuToggle = doc.querySelector(".menu-toggle");
  const mobileMenu = doc.querySelector("#mobile-menu");
  const contactForm = doc.querySelector("[data-contact-form]");
  const formSuccess = doc.querySelector("[data-form-success]");

  let menuOpen = false;
  let menuReturnFocus = null;

  /* Header state and active section */
  const onScroll = () => {
    header?.classList.toggle("is-scrolled", window.scrollY > 12);

    if (!hasSectionSpy) return;

    const probe = window.scrollY + 200;
    let active = "home";
    sections.forEach((section) => {
      if (section.offsetTop <= probe) active = section.id;
    });

    navLinks.forEach((link) => {
      const isActive = link.dataset.nav === active;
      link.classList.toggle("is-active", isActive);
      if (isActive) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  };

  let frame = 0;
  const requestScroll = () => {
    if (frame) return;
    frame = window.requestAnimationFrame(() => {
      onScroll();
      frame = 0;
    });
  };

  window.addEventListener("scroll", requestScroll, { passive: true });
  window.addEventListener("resize", requestScroll, { passive: true });
  onScroll();

  /* Mobile menu */
  const setMenu = (open, returnFocus = true) => {
    if (!mobileMenu || !menuToggle) return;
    menuOpen = open;
    body.classList.toggle("menu-open", open);
    mobileMenu.classList.toggle("is-open", open);
    mobileMenu.setAttribute("aria-hidden", String(!open));
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");

    if (open) {
      menuReturnFocus = doc.activeElement;
      window.setTimeout(() => {
        mobileMenu.querySelector(".mobile-menu__close")?.focus();
      }, 160);
    } else if (returnFocus && menuReturnFocus instanceof HTMLElement) {
      menuReturnFocus.focus({ preventScroll: true });
    }
  };

  menuToggle?.addEventListener("click", () => setMenu(!menuOpen));
  doc.querySelectorAll("[data-menu-close], [data-menu-link]").forEach((el) => {
    el.addEventListener("click", () => setMenu(false, false));
  });

  doc.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuOpen) {
      setMenu(false);
      return;
    }
    if (event.key !== "Tab" || !menuOpen || !mobileMenu) return;
    const focusables = [...mobileMenu.querySelectorAll("a[href], button:not([disabled])")].filter(
      (el) => el.offsetParent !== null
    );
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (event.shiftKey && doc.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && doc.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 980 && menuOpen) setMenu(false, false);
  });

  /* Demo contact form */
  contactForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;
    contactForm.reset();
    if (formSuccess) {
      formSuccess.hidden = false;
      window.setTimeout(() => {
        formSuccess.hidden = true;
      }, 5000);
    }
  });
  /* Subtle scroll-center color reveal for partner logo wall */
  const clientWalls = doc.querySelectorAll(".svc-clients");
  if (clientWalls.length && "IntersectionObserver" in window) {
    const logoObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle("is-in-focus", entry.isIntersecting);
        });
      },
      { rootMargin: "-22% 0px -22% 0px", threshold: 0.12 }
    );
    clientWalls.forEach((wall) => logoObserver.observe(wall));
  }
})();
