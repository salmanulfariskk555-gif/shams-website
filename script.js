/* SHAMS website interactions */
(() => {
  // SHAMS official logo favicon (use the supplied WebP logo asset).
  ["icon", "shortcut icon", "apple-touch-icon"].forEach(rel => {
    const link = document.createElement("link");
    link.rel = rel;
    link.href = "shams-logo-final.webp?v=shams-favicon-20261223b";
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
    menuButton?.setAttribute("aria-expanded", "false");
    menuButton?.setAttribute("aria-label", "Open menu");
    if (menuButton) menuButton.textContent = "☰";
  }

  // Build the branded mobile panel once, while keeping the existing desktop nav.
  if (nav && !nav.querySelector(".mobile-menu-brand")) {
    const sourceLogo = document.querySelector("header .head .logo-brand");
    if (sourceLogo) {
      const mobileLogo = sourceLogo.cloneNode(true);
      mobileLogo.classList.add("mobile-menu-brand");
      mobileLogo.setAttribute("href", "index.html");
      nav.prepend(mobileLogo);
    }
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
    button.addEventListener("click", event => {
      if (window.innerWidth <= 900) {
        event.preventDefault();
        const parent = button.parentElement;
        parent.classList.toggle("open");
      }
    });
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
        event.preventDefault();
        link.parentElement?.classList.toggle("open");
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
      if (window.innerWidth <= 900 && !link.classList.contains("subdrop-trigger")) {
        nav?.classList.remove("mobile-open");
        menuButton?.setAttribute("aria-expanded", "false");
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

  // One consistent, complete SHAMS footer across every page.
  const siteFooter = document.querySelector("footer");
  if (siteFooter) {
    siteFooter.innerHTML = `
      <div class="wrap footer-main">
        <div class="footer-brand">
          <a class="brand logo-brand" href="index.html" aria-label="SHAMS Business Services">
            <img src="shams-logo-final.webp?v=footer-brand-20261223" alt="SHAMS Business Services" width="600" height="200">
          </a>
          <p>Your trusted partner in business setup, visa assistance and document clearance services in Dubai, UAE.</p>
          <a class="footer-review" href="https://www.google.com/search?q=SHAMS+Document+Clearance+Services+Dubai+Google+Reviews" target="_blank" rel="noopener">Google Reviews ↗</a>
        </div>
        <div class="footer-column">
          <h3>Quick Links</h3>
          <a href="index.html">Home</a>
          <a href="about.html">About SHAMS</a>
          <a href="all-services.html">All Services</a>
          <a href="resources.html">Resources</a>
          <a href="news.html">News &amp; Updates</a>
          <a href="refer-earn.html">Refer &amp; Earn</a>
        </div>
        <div class="footer-column">
          <h3>Our Services</h3>
          <a href="business-setup.html">Business Setup</a>
          <a href="license-services.html">License Services</a>
          <a href="residence-visa.html">Residence Visa</a>
          <a href="golden-visa.html">Golden Visa</a>
          <a href="pro-services.html">PRO Services</a>
          <a href="document-clearing.html">Document Clearing</a>
        </div>
        <div class="footer-column footer-contact">
          <h3>Contact SHAMS</h3>
          <a href="tel:+971588853354"><span>Phone</span>+971 58 885 3354</a>
          <a href="https://wa.me/971588853354" target="_blank" rel="noopener"><span>WhatsApp</span>Chat with our team ↗</a>
          <a href="mailto:info@shamsbiz.com"><span>Email</span>info@shamsbiz.com</a>
          <p><span>Location</span>Dubai, United Arab Emirates</p>
          <a href="https://www.instagram.com/alshamsdoc/" target="_blank" rel="noopener"><span>Instagram</span>@alshamsdoc ↗</a>
        </div>
      </div>
      <div class="wrap footer-bottom">
        <div class="footer-legal"><a href="privacy.html">Privacy Policy</a><a href="terms.html">Terms &amp; Conditions</a><a href="contact.html">Contact Us</a></div>
        <div class="copyright">© <span id="year"></span> SHAMS Business Services. All rights reserved. <span>Dubai, UAE</span></div>
      </div>`;
  }

  document.querySelectorAll(".year").forEach(node => node.textContent = new Date().getFullYear());
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();