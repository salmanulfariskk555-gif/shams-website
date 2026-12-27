/* SHAMS website interactions */
(() => {
  // Normalize every page to the homepage's shared SHAMS header and navigation.
  const canonicalHeader = "<header><div class=\"wrap head\"><a class=\"brand logo-brand\" href=\"#home\" aria-label=\"SHAMS Business Services\"><img src=\"SHAMS-original-logo-transparent-HD.png?v=20261226-logo-v9\" alt=\"SHAMS Business Services — Business Setup, Golden Visa and Visa Services\" width=\"600\" height=\"200\"></a><div class=\"topbar\"><div class=\"topflex\"><span class=\"contact-item\"><b>☎</b><span><a href=\"tel:+971588853354\">+971 588853354</a><small>Call Us</small></span></span><span class=\"contact-item\"><b>✉</b><span><a href=\"mailto:info@shamsbiz.com\">info@shamsbiz.com</a><small>Email Us</small></span></span><span class=\"contact-item\"><b>⌖</b><span>Dubai, UAE<small>Visit us</small></span></span></div></div><a class=\"call\" href=\"service-enquiry.html\">COST CALCULATOR</a><a class=\"refer-cta\" href=\"contact.html\">GET A FREE CONSULTATION ↗</a><button class=\"hamb\" aria-label=\"Toggle menu\">☰</button></div></header>";
  const canonicalNav = "<nav><div class=\"wrap navlinks\"><a href=\"index.html\">Home</a><a href=\"about.html\">About Us</a><div class=\"drop\"><button>Company Setup⌄</button><div class=\"dropdown company-menu\"><a href=\"business-setup.html\">Business Setup Overview</a><a href=\"mainland-setup.html\">Mainland Setup</a><div class=\"subdrop\"><a class=\"subdrop-trigger\" href=\"freezone-setup.html\">Free Zone Setup <span>›</span></a><div class=\"subdropdown\"><a href=\"freezone-setup.html#ifza\">IFZA Free Zone Business Setup</a><a href=\"freezone-setup.html#rakez\">Ras Al Khaimah Economic Zone (RAKEZ)</a><a href=\"freezone-setup.html#spc\">SPC Free Zone Business Setup</a><a href=\"freezone-setup.html#shams\">SHAMS Free Zone Business Setup</a><a href=\"freezone-setup.html#dmcc\">DMCC Free Zone Company Formation</a><a href=\"freezone-setup.html#adgm\">ADGM Free Zone Company Setup</a><a href=\"freezone-setup.html#dafza\">Company Formation in Dubai Airport Free Zone</a><a href=\"freezone-setup.html#meydan\">Company Formation in Meydan Free Zone</a><a href=\"freezone-setup.html#jafza\">Company Formation in JAFZA | Jebel Ali Free Zone Authority</a><a href=\"freezone-setup.html#kizad\">KIZAD Free Zone Business Setup</a><a href=\"freezone-setup.html#dso\">Dubai Silicon Oasis Free Zone Company Formation</a><a href=\"freezone-setup.html#ffza\">Fujairah Free Zone Authority (FFZA)</a><a href=\"freezone-setup.html#masdar\">Masdar City Free Zone (MCFZ)</a></div></div><a href=\"offshore-setup.html\">Offshore Setup</a></div></div><div class=\"drop\"><button>Services⌄</button><div class=\"dropdown service-mega\"><div class=\"service-group\"><h4>LICENSE</h4><a href=\"license-renewal.html\">License Renewal</a><a href=\"license-modification.html\">License Modification</a></div><div class=\"service-group\"><h4>VISA</h4><a href=\"residence-visa.html\">Residence Visa</a><a href=\"dependent-visa.html\">Dependent Visa</a><a href=\"golden-visa.html\">Golden Visa</a></div><div class=\"service-group\"><h4>FINANCE &amp; BANKING</h4><a href=\"bank-account-opening.html\">Bank Account Opening</a></div><div class=\"service-group\"><h4>OTHER</h4><a href=\"vip-medical-eid.html\">VIP Medical Test &amp; Emirates ID</a><a href=\"customs-registration.html\">Customs Registration</a><a href=\"product-registration.html\">Product Registration</a><a href=\"office-spaces.html\">Office Spaces</a></div></div></div><div class=\"drop\"><button>Resources⌄</button><div class=\"dropdown\"><a href=\"resources.html\">Blogs & Guides</a><a href=\"resources.html#faq\">FAQs</a><a href=\"news.html\">News & Updates</a><a href=\"careers.html\">Careers</a><a href=\"refer-earn.html\">Refer & Earn</a></div></div><a href=\"contact.html\">Contact Us</a><a class=\"nav-refer\" href=\"refer-earn.html\">REFER AND EARN</a></div></nav>";
  const oldHeader = document.querySelector("header");
  if (oldHeader) {
    oldHeader.outerHTML = canonicalHeader + canonicalNav;
    // Keep only the newly inserted canonical navigation; remove the page's old nav.
    const canonicalNavNode = document.querySelector("header + nav");
    document.querySelectorAll("body > nav").forEach(node => {
      if (node !== canonicalNavNode) node.remove();
    });
  }
  // Shared SHAMS footer: one consistent layout on every page.
  const canonicalFooter = `<footer class="shams-site-footer">
    <div class="shams-footer-main">
      <div class="wrap shams-footer-grid">
        <section class="shams-footer-brand">
          <a class="shams-footer-logo" href="index.html" aria-label="SHAMS Business Services">
            <img src="SHAMS-original-logo-transparent-HD.png?v=20261226-logo-v9" alt="SHAMS Business Services">
          </a>
          <p>Your trusted partner in business setup, visa services and document clearance in Dubai.</p>
          <div class="shams-footer-social">
            <a href="https://www.instagram.com/alshamsdoc/" target="_blank" rel="noopener" aria-label="Instagram">Instagram ↗</a>
          </div>
        </section>
        <section class="shams-footer-useful">
          <h3>Useful Links</h3>
          <div class="shams-footer-link-columns">
            <div>
              <a href="about.html">About Us</a>
              <a href="business-setup.html">Business Setup</a>
              <a href="freezone-setup.html">Free Zone</a>
              <a href="mainland-setup.html">Mainland</a>
            </div>
            <div>
              <a href="all-services.html">Services</a>
              <a href="resources.html">Resources &amp; Blogs</a>
              <a href="careers.html">Careers</a>
              <a href="contact.html">Contact Us</a>
            </div>
          </div>
        </section>
        <section class="shams-footer-contact">
          <div class="shams-contact-card">
            <div class="shams-contact-item">
              <span class="shams-contact-icon" aria-hidden="true">⌖</span>
              <div><h3>Visit Us</h3><p>Dubai, United Arab Emirates</p></div>
            </div>
            <div class="shams-contact-item">
              <span class="shams-contact-icon" aria-hidden="true">☎</span>
              <div><h3>Call Us</h3><a href="tel:+971588853354">+971 58 885 3354</a></div>
            </div>
            <div class="shams-contact-item">
              <span class="shams-contact-icon" aria-hidden="true">✉</span>
              <div><h3>Mail Us</h3><a href="mailto:info@shamsbiz.com">info@shamsbiz.com</a></div>
            </div>
          </div>
        </section>
      </div>
    </div>
    <div class="shams-footer-bottom">
      <div class="wrap shams-footer-bottom-inner">
        <p>© <span id="year"></span> SHAMS Business Services. All rights reserved.</p>
        <div class="shams-footer-legal"><a href="privacy.html">Privacy Policy</a><a href="terms.html">Terms &amp; Conditions</a><a href="contact.html">Contact</a></div>
        <a class="shams-footer-top" href="#top" aria-label="Back to top">Back to top ↑</a>
      </div>
    </div>
  </footer>`;
  const existingFooter = document.querySelector("footer");
  if (existingFooter) existingFooter.outerHTML = canonicalFooter;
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

  const nav = document.querySelector(":is(body > nav, header > nav)");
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
        mobileLogoImage.src = "SHAMS-original-logo-transparent-HD.png?v=20261227-logo-clean-v10";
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
      if (target instanceof Element && !target.closest("header, :is(body > nav, header > nav)")) closeMobileMenu();
    }
  });

  document.querySelectorAll(":is(body > nav, header > nav) .drop > button").forEach(button => {
    button.setAttribute("aria-expanded", "false");
    button.addEventListener("click", event => {
      event.preventDefault();
      event.stopPropagation();
      const parent = button.parentElement;
      const wasOpen = parent.classList.contains("open") && parent.dataset.menuOpen === "true";
      document.querySelectorAll(":is(body > nav, header > nav) .drop").forEach(item => {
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
    if (event.target instanceof Element && !event.target.closest(":is(body > nav, header > nav) .drop")) {
      document.querySelectorAll(":is(body > nav, header > nav) .drop.open").forEach(item => {
        item.classList.remove("open", "click-closed");
        item.querySelector(":scope > button")?.setAttribute("aria-expanded", "false");
      });
    }
  });

  document.querySelectorAll(".service-mega").forEach(root => {
    // Convert the service directory into an interactive category/detail menu.
    const legacyGroups = [...root.querySelectorAll(":scope > .service-group")];
    if (legacyGroups.length && !root.querySelector(":scope > .mega-cats")) {
      const categories = document.createElement("div");
      categories.className = "mega-cats";
      const panelsWrap = document.createElement("div");
      panelsWrap.className = "mega-panels";
      legacyGroups.forEach((group, index) => {
        const heading = group.querySelector("h4");
        const label = heading?.textContent.trim() || "SERVICES";
        const panelId = "service-panel-" + index;
        const button = document.createElement("button");
        button.type = "button";
        button.className = "mega-cat";
        button.dataset.panel = panelId;
        button.setAttribute("aria-expanded", index === 0 ? "true" : "false");
        button.textContent = label;
        const panel = document.createElement("div");
        panel.className = "mega-panel";
        panel.id = panelId;
        [...group.querySelectorAll("a")].forEach(link => panel.appendChild(link));
        categories.appendChild(button);
        panelsWrap.appendChild(panel);
      });
      root.replaceChildren(categories, panelsWrap);
    }
    const cats = [...root.querySelectorAll(".mega-cat")];
    const panels = [...root.querySelectorAll(".mega-panel")];
    const activate = (button) => {
      cats.forEach(item => { item.classList.toggle("active", item === button); item.setAttribute("aria-expanded", String(item === button)); });
      panels.forEach(panel => panel.classList.toggle("active", panel.id === button.dataset.panel));
    };
    if (window.innerWidth > 900 && cats.length && !cats.some(button => button.classList.contains("active"))) activate(cats[0]);
    cats.forEach(button => button.addEventListener("click", () => {
      if (window.innerWidth <= 900 && button.classList.contains("active")) {
        button.classList.remove("active");
        button.setAttribute("aria-expanded", "false");
        panels.forEach(panel => panel.classList.remove("active"));
      } else {
        activate(button);
      }
    }));
  });


  document.querySelectorAll(":is(body > nav, header > nav) .subdrop-trigger").forEach(link => {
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
  document.querySelectorAll(":is(body > nav, header > nav) a[href]").forEach(link => {
    const rawHref = link.getAttribute("href") || "";
    const linkPath = rawHref.split("#")[0].split("?")[0].split("/").pop().toLowerCase();
    if (linkPath && linkPath === currentPath) {
      link.classList.add("current-page");
      link.closest(".drop")?.classList.add("current-section");
    }
  });

  document.querySelectorAll(":is(body > nav, header > nav) a").forEach(link => {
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
    logo.src = "SHAMS-original-logo-transparent-HD.png?v=20261227-logo-clean-v10";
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


/* Keep the header in its original layout on page load; pin only the menu after scrolling. */
(function(){
 function setupScrollNavigation(){
  var nav=document.querySelector(":is(body > nav, header > nav)");
  if(!nav || nav.dataset.scrollPinReady==="1") return;
  nav.dataset.scrollPinReady="1";
  var threshold=nav.getBoundingClientRect().top+window.pageYOffset;
  var update=function(){
   var shouldPin=window.pageYOffset>threshold;
   nav.classList.toggle("nav-scroll-fixed",shouldPin);
  };
  window.addEventListener("scroll",update,{passive:true});
  window.addEventListener("resize",function(){
   if(!nav.classList.contains("nav-scroll-fixed")){
    threshold=nav.getBoundingClientRect().top+window.pageYOffset;
   }
   update();
  });
  update();
 }
 if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",setupScrollNavigation);
 else setupScrollNavigation();
})();
