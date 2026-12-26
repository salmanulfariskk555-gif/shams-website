/* SHAMS website interactions */
(() => {
  // SHAMS official logo favicon (use the supplied WebP logo asset).
  ["icon", "shortcut icon", "apple-touch-icon"].forEach(rel => {
    const link = document.createElement("link");
    link.rel = rel;
    link.href = "shams-logo.png?v=shams-favicon-20261223b";
    document.head.appendChild(link);
  });

  const WA_NUMBER = "971588853354";
  const pageName = (window.location.pathname.split("/").pop() || "index.html").replace(/\.html$/i, "").toLowerCase();
  if (pageName && pageName !== "index") document.body.classList.add("page-" + pageName);

  const nav = document.querySelector("header nav");
  const menuButton = document.querySelector(".hamb");

  // Declare before wiring the close button (avoids initialization error).
  function closeMobileMenu() {
    nav?.classList.remove("mobile-open");
    document.body.classList.remove("mobile-menu-open");
    menuButton?.setAttribute("aria-expanded", "false");
    menuButton?.setAttribute("aria-label", "Open menu");
    if (menuButton) menuButton.textContent = "☰";
  }

  // Reference-style mobile panel: SHAMS logo on the left, menu on the right.
  if (nav && !nav.querySelector(".mobile-menu-brand")) {
    const sourceLogo = document.querySelector("header .head .logo-brand");
    if (sourceLogo) {
      const mobileLogo = sourceLogo.cloneNode(true);
      mobileLogo.classList.add("mobile-menu-brand");
      mobileLogo.setAttribute("href", "index.html");
      // Use the clean logo asset in the mobile panel and force a neutral white tile.
      const mobileLogoImage = mobileLogo.querySelector("img");
      if (mobileLogoImage) {
        mobileLogoImage.src = "SHAMS-original-logo-transparent-HD.png?v=20261226-logo-v9";
        mobileLogoImage.style.setProperty("background", "transparent", "important");
        mobileLogoImage.style.setProperty("object-fit", "contain", "important");
      }
      mobileLogo.style.setProperty("background", "transparent", "important");
      mobileLogo.style.setProperty("background-image", "none", "important");
      mobileLogo.style.setProperty("border", "0", "important");
      mobileLogo.style.setProperty("box-shadow", "none", "important");
      mobileLogo.prepend(document.createTextNode(""));
      nav.prepend(mobileLogo);
    }
  }
  if (nav && !nav.querySelector(".mobile-menu-close")) {
    const closeButton = document.createElement("button");
    closeButton.className = "mobile-menu-close";
    closeButton.type = "button";
    closeButton.setAttribute("aria-label", "Close menu");
    closeButton.innerHTML = "&times;";
    nav.appendChild(closeButton);
    closeButton.addEventListener("click", closeMobileMenu);
  }

  menuButton?.addEventListener("click", () => {
    const open = nav?.classList.toggle("mobile-open") ?? false;
    document.body.classList.toggle("mobile-menu-open", open);
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menuButton.textContent = open ? "×" : "☰";
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeMobileMenu();
  });
  document.addEventListener("click", event => {
    if (window.innerWidth <= 900 && nav?.classList.contains("mobile-open")) {
      const target = event.target;
      if (target instanceof Element && !target.closest("header")) closeMobileMenu();
    }
  });

  document.querySelectorAll("header nav .drop > button").forEach(button => {
    button.setAttribute("aria-expanded", "false");
    button.addEventListener("click", event => {
      event.preventDefault();
      event.stopPropagation();
      const parent = button.parentElement;
      const wasOpen = parent.classList.contains("open") && parent.dataset.menuOpen === "true";
      document.querySelectorAll("header nav .drop").forEach(item => {
        item.classList.remove("open", "click-closed");
        item.dataset.menuOpen = "false";
        item.querySelector(":scope > button")?.setAttribute("aria-expanded", "false");
        item.querySelector(":scope > .dropdown")?.style.setProperty("display", "none", "important");
      });
      if (!wasOpen) {
        parent.classList.add("open");
        parent.dataset.menuOpen = "true";
        parent.querySelector(":scope > .dropdown")?.style.removeProperty("display");
        button.setAttribute("aria-expanded", "true");
      } else {
        parent.classList.add("click-closed");
        parent.dataset.menuOpen = "false";
        parent.querySelector(":scope > .dropdown")?.style.setProperty("display", "none", "important");
        button.setAttribute("aria-expanded", "false");
      }
    });
  });

  document.addEventListener("click", event => {
    if (event.target instanceof Element && !event.target.closest("header nav .drop")) {
      document.querySelectorAll("header nav .drop.open").forEach(item => {
        item.classList.remove("open", "click-closed");
        item.querySelector(":scope > button")?.setAttribute("aria-expanded", "false");
      });
    }
  });

  document.querySelectorAll(".service-mega").forEach(root => {
    const cats = [...root.querySelectorAll(".mega-cat")];
    const panels = [...root.querySelectorAll(".mega-panel")];
    const activate = (button) => {
      cats.forEach(item => item.classList.toggle("active", item === button));
      panels.forEach(panel => panel.classList.toggle("active", panel.id === button.dataset.panel));
    };
    if (cats.length && !cats.some(button => button.classList.contains("active"))) activate(cats[0]);
    cats.forEach(button => button.addEventListener("click", () => activate(button)));
  });


  document.querySelectorAll("header nav .subdrop-trigger").forEach(link => {
    link.addEventListener("click", event => {
      if (window.innerWidth <= 900) {
        const parent = link.parentElement;
        if (!parent?.classList.contains("open")) {
          event.preventDefault();
          parent?.classList.add("open");
        }
      }
    });
  });
  // Keep the selected service highlighted after navigation.
  const currentPath = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
  document.querySelectorAll("header nav a[href]").forEach(link => {
    const rawHref = link.getAttribute("href") || "";
    const linkPath = rawHref.split("#")[0].split("?")[0].split("/").pop().toLowerCase();
    if (linkPath && linkPath === currentPath) {
      link.classList.add("current-page");
      link.closest(".drop")?.classList.add("current-section");
    }
  });

  document.querySelectorAll("header nav a").forEach(link => {
    link.addEventListener("click", () => {
      if (window.innerWidth <= 900 && (!link.classList.contains("subdrop-trigger") || link.parentElement?.classList.contains("open"))) {
        nav?.classList.remove("mobile-open");
        document.body.classList.remove("mobile-menu-open");
        menuButton?.setAttribute("aria-expanded", "false");
        menuButton?.setAttribute("aria-label", "Open menu");
        if (menuButton) menuButton.textContent = "☰";
      }
    });
  });

  function sendToWhatsApp(form) {
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const fields = [];
    for (const [key, value] of data.entries()) {
      if (String(value).trim()) fields.push(key.replace(/[_-]/g, " ") + ": " + String(value).trim());
    }
    const message = "Hello SHAMS, I would like to enquire about your services.\n\n" + fields.join("\n");
    window.open("https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(message), "_blank", "noopener");
  }

  ["enquiry", "quick-enquiry", "page-enquiry"].forEach(id => {
    const form = document.getElementById(id);
    form?.addEventListener("submit", event => {
      event.preventDefault();
      sendToWhatsApp(form);
    });
  });

  // Consistent, reference-inspired SHAMS footer across every page.
  const siteFooter = document.querySelector("footer");
  if (siteFooter) {
    siteFooter.innerHTML = `
      <div class="shams-footer-main">
        <div class="shams-footer-inner">
          <div class="shams-footer-brand">
            <a class="shams-footer-logo" href="index.html" aria-label="SHAMS Business Services">
              <img src="SHAMS-original-logo-transparent-HD.png?v=20261226-logo-v9" alt="SHAMS Business Services" width="600" height="200">
            </a>
            <div class="shams-socials">
              <a href="https://www.instagram.com/alshamsdoc/" target="_blank" rel="noopener" aria-label="Instagram">Instagram ↗</a>
            </div>
            <h3>Useful Links</h3>
            <div class="shams-useful-links">
              <a href="about.html">About Us</a>
              <a href="careers.html">Careers</a>
              <a href="business-setup.html">Business Setup</a>
              <a href="resources.html">Resources</a>
              <a href="mainland-setup.html">Mainland</a>
              <a href="contact.html">Contact Us</a>
              <a href="freezone-setup.html">Free Zone</a>
              <a href="news.html">News &amp; Updates</a>
            </div>
          </div>
          <div class="shams-contact-card">
            <section class="shams-contact-item">
              <span class="shams-contact-icon" aria-hidden="true">⌖</span>
              <h3>Visit Us</h3>
              <p>Dubai, United Arab Emirates</p>
            </section>
            <section class="shams-contact-item">
              <span class="shams-contact-icon" aria-hidden="true">☎</span>
              <h3>Call Us</h3>
              <a href="tel:+971588853354">+971 58 885 3354</a>
            </section>
            <section class="shams-contact-item">
              <span class="shams-contact-icon" aria-hidden="true">✉</span>
              <h3>Mail Us</h3>
              <a href="mailto:info@shamsbiz.com">info@shamsbiz.com</a>
            </section>
          </div>
        </div>
      </div>
      <div class="shams-footer-bottom">
        <div class="shams-footer-bottom-inner">
          <p>© <span id="year"></span> SHAMS Business Services. All rights reserved.</p>
          <div class="shams-footer-legal">
            <a href="privacy.html">Privacy Policy</a>
            <a href="terms.html">Terms &amp; Conditions</a>
            <a href="contact.html">Contact Us</a>
          </div>
        </div>
      </div>`;
  }

  document.querySelectorAll(".year").forEach(node => node.textContent = new Date().getFullYear());
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();

/* Use the complete SHAMS brand logo, including service descriptors and tagline. */
document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll(".logo-brand img").forEach(function (logo) {
    logo.src = "SHAMS-original-logo-transparent-HD.png?v=full-brand-20261226";
    logo.alt = "SHAMS Business Services — Business Setup, Golden Visa, Visa Services. Your Trusted Partner in Business & Visa Services.";
    logo.style.filter = "none";
    logo.style.mixBlendMode = "normal";
    logo.style.objectFit = "contain";
  });
});


/* Keep the original SHAMS logo pixels crisp; do not apply colour or glow filters. */
document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll(".logo-brand img, .mobile-menu-brand img").forEach(function (logo) {
    logo.style.filter = "none";
    logo.style.mixBlendMode = "normal";
    logo.style.opacity = "1";
    logo.style.imageRendering = "auto";
  });
});


/* SHAMS typographic logo: editable HTML/CSS lettering, sized to the original header mark. */
document.addEventListener("DOMContentLoaded", function () {
  function makeShamsWordmark() {
    return '<span class="shams-css-logo" role="img" aria-label="SHAMS Business Services. Business Setup, Golden Visa, Visa Services. Your Trusted Partner in Business and Visa Services.">' +
      '<span class="shams-css-main"><span class="shams-css-symbol">S</span><span class="shams-css-name"><span class="shams-css-title">SHAMS</span><span class="shams-css-subtitle">BUSINESS SERVICES</span></span></span>' +
      '<span class="shams-css-rule"></span>' +
      '<span class="shams-css-services">BUSINESS SETUP <i>•</i> GOLDEN VISA <i>•</i> VISA SERVICES</span>' +
      '<span class="shams-css-tagline">Your Trusted Partner in <b>Business &amp; Visa Services.</b></span>' +
      '</span>';
  }
  document.querySelectorAll("header .logo-brand, header .mobile-menu-brand, footer .shams-footer-logo").forEach(function (brand) {
    brand.innerHTML = makeShamsWordmark();
  });
});
