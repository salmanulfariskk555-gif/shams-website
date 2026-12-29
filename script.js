/* SHAMS website interactions */
(() => {

  // Force the current shared responsive stylesheet on every page, including older cache-busted HTML files.
  document.querySelectorAll('link[rel="stylesheet"][href*="styles.css"]').forEach(link => {
    const url = new URL(link.href, window.location.href);
    url.searchParams.set("v", "20261229-shared-nav-v156");
    link.href = url.href;
  });

  // Normalize every page to the homepage's shared SHAMS header and navigation.
  const canonicalHeader = "<header><div class=\"wrap head\"><a class=\"brand logo-brand\" href=\"/\" aria-label=\"SHAMS Business Services\"><img src=\"/SHAMS-original-logo-transparent-HD.png?v=20261226-logo-v9\" alt=\"SHAMS Business Services — Business Setup, Golden Visa and Visa Services\" width=\"600\" height=\"200\"></a><div class=\"topbar\"><div class=\"topflex\"><span class=\"contact-item\"><b>☎</b><span><a href=\"tel:+971588853354\">+971 588853354</a><small>Call Us</small></span></span><span class=\"contact-item\"><b>✉</b><span><a href=\"mailto:info@shamsbiz.com\">info@shamsbiz.com</a><small>Email Us</small></span></span><span class=\"contact-item\"><b>⌖</b><span>Dubai, UAE<small>Visit us</small></span></span></div></div><a class=\"call\" href=\"/cost-calculator/\">COST CALCULATOR</a><a class=\"refer-cta\" href=\"/contact/\">GET A FREE CONSULTATION ↗</a><button class=\"hamb\" aria-label=\"Toggle menu\">☰</button></div></header>";
  const canonicalNav = "<nav><div class=\"wrap navlinks\"><a href=\"/\">Home</a><a href=\"/about/\">About Us</a><div class=\"drop\"><button>Company Setup⌄</button><div class=\"dropdown company-menu\"><a href=\"/business-setup/\">Business Setup Overview</a><a href=\"/mainland-setup/\">Mainland Setup</a><div class=\"subdrop\"><a class=\"subdrop-trigger\" href=\"/freezone-setup/\">Free Zone Setup <span>›</span></a><div class=\"subdropdown\"><a href=\"/freezone-setup/#ifza\">IFZA Free Zone Business Setup</a><a href=\"/freezone-setup/#rakez\">Ras Al Khaimah Economic Zone (RAKEZ)</a><a href=\"/freezone-setup/#spc\">SPC Free Zone Business Setup</a><a href=\"/freezone-setup/#shams\">SHAMS Free Zone Business Setup</a><a href=\"/freezone-setup/#dmcc\">DMCC Free Zone Company Formation</a><a href=\"/freezone-setup/#adgm\">ADGM Free Zone Company Setup</a><a href=\"/freezone-setup/#dafza\">Company Formation in Dubai Airport Free Zone</a><a href=\"/freezone-setup/#meydan\">Company Formation in Meydan Free Zone</a><a href=\"/freezone-setup/#jafza\">Company Formation in JAFZA | Jebel Ali Free Zone Authority</a><a href=\"/freezone-setup/#kizad\">KIZAD Free Zone Business Setup</a><a href=\"/freezone-setup/#dso\">Dubai Silicon Oasis Free Zone Company Formation</a><a href=\"/freezone-setup/#ffza\">Fujairah Free Zone Authority (FFZA)</a><a href=\"/freezone-setup/#masdar\">Masdar City Free Zone (MCFZ)</a></div></div><a href=\"/offshore-setup/\">Offshore Setup</a></div></div><div class=\"drop\"><button>Services⌄</button><div class=\"dropdown service-mega\"><div class=\"mega-cats\" role=\"tablist\" aria-label=\"Service categories\"><button class=\"mega-cat active\" type=\"button\" data-service-panel=\"lic\" aria-selected=\"true\">LICENSE <span>›</span></button><button class=\"mega-cat\" type=\"button\" data-service-panel=\"vis\" aria-selected=\"false\">VISA <span>›</span></button><button class=\"mega-cat\" type=\"button\" data-service-panel=\"fin\" aria-selected=\"false\">FINANCE &amp; BANKING <span>›</span></button><button class=\"mega-cat\" type=\"button\" data-service-panel=\"oth\" aria-selected=\"false\">OTHER <span>›</span></button></div><div class=\"mega-panels\"><div class=\"mega-panel active\" id=\"lic\"><a href=\"/license-services/\">All License Services</a><a href=\"/license-renewal/\">License Renewal</a><a href=\"/license-modification/\">License Modification</a><a href=\"/license-cancellation/\">License Cancellation</a><a href=\"/license-freezing/\">License Freezing</a></div><div class=\"mega-panel\" id=\"vis\"><a href=\"/residence-visa/\">Residence Visa</a><a href=\"/dependent-visa/\">Dependent Visa</a><a href=\"/golden-visa/\">Golden Visa</a></div><div class=\"mega-panel\" id=\"fin\"><a href=\"/bank-account-opening/\">Bank Account Opening</a></div><div class=\"mega-panel\" id=\"oth\"><a href=\"/vip-medical-eid/\">VIP Medical Test &amp; Emirates ID</a><a href=\"/customs-registration/\">Customs Registration</a><a href=\"/product-registration/\">Product Registration</a><a href=\"/office-spaces/\">Office Spaces</a></div></div></div><div class=\"drop\"><button>Resources⌄</button><div class=\"dropdown\"><a href=\"/resources/\">Blogs & Guides</a><a href=\"/resources/#faq\">FAQs</a><a href=\"/news/\">News & Updates</a><a href=\"/careers/\">Careers</a><a href=\"/refer-earn/\">Refer & Earn</a></div></div><a class=\"nav-contact-link\" href=\"/contact/\">Contact Us</a><a class=\"nav-refer\" href=\"/refer-earn/\">REFER AND EARN</a></div></nav>";
  const oldHeader = document.querySelector("header");
  if (oldHeader) {
    oldHeader.outerHTML = canonicalHeader.replace("</header>", canonicalNav + "</header>");
    // Keep one shared top bar. Older pages place a top bar outside the header;
    // the canonical header already includes it, so remove those legacy duplicates.
    document.querySelectorAll('.topbar').forEach(node => {
      if (!node.closest('header')) node.remove();
    });
    // Keep only the newly inserted canonical navigation; remove the page's old nav.
    const canonicalNavNode = document.querySelector("header > nav");
    document.querySelectorAll("body > nav").forEach(node => {
      if (node !== canonicalNavNode) node.remove();
    });
  }
  // Resolve the canonical navigation before any menu setup uses it.
  const nav = document.querySelector("header > nav") || document.querySelector("body > nav");

  // Keep the mobile-only logo, Careers shortcut and close control out of desktop flow.
  const mobileOnlyNodes = nav?.querySelectorAll(".mobile-menu-brand, .mobile-careers-link, .mobile-menu-close") || [];
  mobileOnlyNodes.forEach(node => {
    node.style.removeProperty("position");
    node.style.removeProperty("left");
    node.style.removeProperty("top");
    node.style.removeProperty("transform");
  });

  // Desktop navigation: equal-width slots with stable label alignment across laptop sizes.
  const navLinks = document.querySelector("header > nav > .navlinks");
  if (navLinks) {
    const desktop = window.matchMedia("(min-width: 901px)").matches;
    const set = (node, styles) => Object.entries(styles).forEach(([key, value]) => node.style.setProperty(key, value, "important"));
    if (desktop) {
      navLinks.querySelector(".mobile-careers-link")?.style.setProperty("display","none","important");
      set(navLinks, {
        display:"flex","flex-direction":"row","flex-wrap":"nowrap",
        "align-items":"stretch","justify-content":"space-between",
        width:"100%","max-width":"1240px","min-width":"0",
        height:"62px","min-height":"62px",margin:"0 auto",
        padding:"0 10px",gap:"8px","box-sizing":"border-box"
      });
      Array.from(navLinks.children).filter(node => !node.classList.contains("mobile-careers-link")).forEach(node => {
        set(node,{
          display:"flex",position:"relative",float:"none",clear:"none",
          flex:"1 1 0",width:"auto","min-width":"0","max-width":"none",
          height:"62px","min-height":"62px",margin:"0",padding:"0",
          "align-items":"stretch","justify-content":"stretch",
          transform:"none",inset:"auto","box-sizing":"border-box"
        });
        const control=node.matches(".drop")?node.querySelector(":scope > button"):node;
        if(control)set(control,{
          display:"flex",position:"relative",width:"100%",height:"62px","min-height":"62px",
          margin:"0",padding:"0 8px","align-items":"center","justify-content":"center",
          "text-align":"center","white-space":"nowrap","text-transform":"uppercase",
          "font-size":"clamp(10px, .82vw, 12px)","line-height":"1.2",
          "letter-spacing":".035em","box-sizing":"border-box",transform:"none",inset:"auto"
        });
      });
      const serviceDrop=navLinks.children[3];
      const resourceDrop=navLinks.children[4];
      const companyDrop=navLinks.children[2];
      [companyDrop,serviceDrop,resourceDrop].forEach(drop=>{if(drop)set(drop,{position:"relative"});});
      const serviceMenu=serviceDrop?.querySelector(":scope > .service-mega");
      if(serviceMenu)set(serviceMenu,{
        position:"absolute",top:"100%",left:"50%",right:"auto",transform:"translateX(-50%)",
        width:"600px","min-width":"560px","max-width":"calc(100vw - 32px)",
        "grid-template-columns":"40% 60%","z-index":"100130"
      });
    } else {
      set(navLinks,{"display":"flex","flex-direction":"column","height":"auto","min-height":"0","width":"100%","max-width":"100%"});
      Array.from(navLinks.children).forEach(node=>set(node,{width:"100%","min-height":"48px",height:"auto",position:"relative",flex:"0 0 auto"}));
    }
  }

  // Services mega-menu: switch the right panel when a category is hovered, focused or clicked.
  document.querySelectorAll("header nav .service-mega").forEach(menu => {
    const cats = menu.querySelectorAll(".mega-cat[data-service-panel]");
    const panels = menu.querySelectorAll(".mega-panel[id]");
    const activate = id => {
      cats.forEach(cat => {
        const active = cat.dataset.servicePanel === id;
        cat.classList.toggle("active", active);
        cat.setAttribute("aria-selected", active ? "true" : "false");
      });
      panels.forEach(panel => panel.classList.toggle("active", panel.id === id));
    };
    cats.forEach(cat => {
      const id = cat.dataset.servicePanel;
      cat.addEventListener("mouseenter", () => activate(id));
      cat.addEventListener("focus", () => activate(id));
      cat.addEventListener("click", () => activate(id));
    });
  });

  // Flip the Company Setup nested menu inward when it would exceed the viewport.
  document.querySelectorAll("header nav .company-menu .subdrop").forEach(item => {
    const placeSubmenu = () => {
      const submenu = item.querySelector(":scope > .subdropdown");
      if (!submenu || window.matchMedia("(max-width: 900px)").matches) return;
      const rect = item.getBoundingClientRect();
      const width = Math.min(350, window.innerWidth - 24);
      if (rect.right + width > window.innerWidth - 12) {
        submenu.style.left = "auto";
        submenu.style.right = "100%";
      } else {
        submenu.style.left = "100%";
        submenu.style.right = "auto";
      }
    };
    item.addEventListener("mouseenter", placeSubmenu);
    item.addEventListener("focusin", placeSubmenu);
  });

  // Normalize legacy .html navigation URLs to the matching clean directory URLs.
  // Keep query strings and hash anchors intact so deep links continue to work.
  const cleanPageSlugs = new Set([
    "about", "all-services", "cost-calculator", "bank-account-opening", "business-setup", "careers",
    "contact", "corporate-tax", "customs-registration", "dependent-visa",
    "document-clearing", "family-visa", "freelance-visa", "freezone-setup",
    "golden-visa", "license-cancellation", "license-freezing", "license-modification",
    "license-renewal", "license-services", "mainland-setup",
    "management-consultancy-license", "news", "office-spaces", "offshore-setup",
    "partner-visa", "privacy", "pro-services", "product-registration",
    "refer-earn", "remote-work-visa", "residence-visa", "resources",
    "service-enquiry", "sitemap", "terms", "uae-license",
    "uk-citizenship-program", "vip-medical-eid", "visa-services"
  ]);
  // Redirect direct visits to legacy .html URLs to their clean public URLs.
  // Preserve query parameters and hash fragments for compatibility.
  const legacyPath = window.location.pathname;
  if (legacyPath.toLowerCase().endsWith(".html") && legacyPath.indexOf("/", 1) === -1) {
    const legacySlug = legacyPath.slice(1, -5).toLowerCase();
    if (legacySlug === "index") {
      window.location.replace("/" + window.location.search + window.location.hash);
    } else if (cleanPageSlugs.has(legacySlug)) {
      window.location.replace("/" + legacySlug + "/" + window.location.search + window.location.hash);
    }
  }
  document.querySelectorAll('a[href]').forEach(link => {
    try {
      const url = new URL(link.getAttribute("href"), window.location.href);
      if (url.origin !== window.location.origin) return;
      const match = url.pathname.match(/^\/([^/]+)\.html$/i);
      if (!match) return;
      const slug = match[1].toLowerCase();
      if (slug === "index") url.pathname = "/";
      else if (cleanPageSlugs.has(slug)) url.pathname = "/" + slug + "/";
      else return;
      link.setAttribute("href", url.pathname + url.search + url.hash);
    } catch (_) {}
  });

  // Footer markup is maintained in each page's HTML. Do not overwrite it here.

  // SHAMS official logo favicon (use the supplied WebP logo asset).
  ["icon", "shortcut icon", "apple-touch-icon"].forEach(rel => {
    const link = document.createElement("link");
    link.rel = rel;
    link.href = "/SHAMS-original-logo-transparent-HD.png?v=20261228-shared-theme-v113";
    document.head.appendChild(link);
  });


  // Replace the placeholder dot in the floating contact link with the recognizable WhatsApp mark.
  document.querySelectorAll("a.wa-float").forEach(link => {
    link.setAttribute("aria-label", "Chat with SHAMS on WhatsApp");
    link.setAttribute("title", "Chat with SHAMS on WhatsApp");
    link.innerHTML = '<svg viewBox="0 0 32 32" aria-hidden="true" focusable="false"><path fill="currentColor" d="M16 3.2A12.5 12.5 0 0 0 5.2 22l-1.5 6.1 6.2-1.6A12.5 12.5 0 1 0 16 3.2Zm0 22.8a10.2 10.2 0 0 1-5.2-1.4l-.4-.2-3.6.9.9-3.5-.2-.4A10.2 10.2 0 1 1 16 26Z"/><path fill="currentColor" d="M12.1 9.7c-.3-.7-.6-.7-.9-.7h-.8c-.3 0-.7.1-1 .5-.4.4-1.3 1.3-1.3 3.1s1.3 3.6 1.5 3.9c.2.2 2.5 4 6.2 5.4 3.1 1.2 3.7 1 4.4.9.7-.1 2.2-.9 2.5-1.8.3-.9.3-1.6.2-1.8-.1-.2-.4-.3-.8-.5l-2.4-1.1c-.3-.1-.6-.2-.8.2-.2.4-.9 1.1-1.1 1.3-.2.2-.4.3-.8.1-.4-.2-1.6-.6-3-1.9-1.1-1-1.9-2.2-2.1-2.6-.2-.4 0-.6.2-.8l.6-.7c.2-.2.3-.4.4-.7.1-.2 0-.5 0-.7Z"/></svg>';
  });

  const WA_NUMBER = "971588853354";
  const pageName = (window.location.pathname.replace(/\/+$/, "").split("/").pop() || "index").replace(/\.html$/i, "").toLowerCase();
  if (document.body && !document.body.id) document.body.id = "top";
  if (pageName && pageName !== "index") document.body.classList.add("page-" + pageName);

  // Shared service-page CTA: show a consistent quick enquiry panel on every service landing page.
  const servicePages = new Set([
    "all-services","business-setup","freezone-setup","mainland-setup","offshore-setup",
    "license-services","license-renewal","license-modification","license-cancellation","license-freezing","uae-license","management-consultancy-license",
    "visa-services","family-visa","dependent-visa","freelance-visa","golden-visa","partner-visa","residence-visa","remote-work-visa","vip-medical-eid","uk-citizenship-program",
    "pro-services","document-clearing","bank-account-opening","corporate-tax","customs-registration","product-registration","office-spaces"
  ]);
  if (servicePages.has(pageName)) {
    const hero = document.querySelector("main .page-hero");
    const wrap = hero?.querySelector(".wrap");
    if (wrap && !wrap.querySelector(".service-hero-cta")) {
      const heading = wrap.querySelector("h1");
      const serviceName = (heading?.textContent || "SHAMS Services").trim();
      const copy = document.createElement("div");
      copy.className = "service-hero-copy";
      if (heading) copy.appendChild(heading);
      const description = wrap.querySelector(":scope > p");
      if (description) copy.appendChild(description);
      const existingCta = wrap.querySelector(":scope > .goldbtn");
      if (existingCta) copy.appendChild(existingCta);
      wrap.appendChild(copy);
      const panel = document.createElement("aside");
      panel.className = "service-hero-cta";
      panel.innerHTML = '<h2>Let’s Get Started</h2><p>Share your details and our team will contact you.</p><form class="service-quick-form"><label>Full Name<input name="name" autocomplete="name" placeholder="Full Name" required></label><label>Phone Number<input name="phone" type="tel" autocomplete="tel" placeholder="Phone Number" required></label><label>Email Address <span>(optional)</span><input name="email" type="email" autocomplete="email" placeholder="Email Address"></label><label>Message<textarea name="message" rows="3" placeholder="Tell us briefly what you need"></textarea></label><input type="hidden" name="service" value="' + serviceName.replace(/&/g,"&amp;").replace(/"/g,"&quot;") + '"><button type="submit">LET’S TALK ↗</button></form>';
      wrap.appendChild(panel);
      hero.classList.add("has-service-cta");
    }
  }

  const menuButton = document.querySelector(".hamb");

  // Mobile: first tap expands the nested Free Zone submenu; the next tap follows its landing-page link.
  nav?.addEventListener("click", event => {
    if (window.innerWidth > 900) return;
    const trigger = event.target instanceof Element ? event.target.closest("a.subdrop-trigger") : null;
    if (!trigger || !nav.contains(trigger)) return;
    const parent = trigger.closest(".subdrop");
    if (!parent || parent.classList.contains("open")) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    parent.classList.add("open");
    trigger.setAttribute("aria-expanded", "true");
  }, true);

  // Route primary navigation links in capture phase so later menu handlers cannot cancel them.
  nav?.addEventListener("click", event => {
    const link = event.target instanceof Element ? event.target.closest("a[href]") : null;
    if (!link || !nav.contains(link)) return;
    const destination = new URL(link.getAttribute("href"), window.location.href);
    if (destination.origin !== window.location.origin) return;
    if (destination.pathname === "/" || destination.pathname.replace(/\/+$/, "") === "/about") {
      event.stopImmediatePropagation();
      window.location.assign(destination.href);
    }
  }, true);

  // Declare before wiring the close button (avoids initialization error).
  function closeMobileMenu() {
    nav?.classList.remove("mobile-open");
    document.body.classList.remove("mobile-menu-open");
    menuButton?.setAttribute("aria-expanded", "false");
    menuButton?.setAttribute("aria-label", "Open menu");
    if (menuButton) menuButton.textContent = "";
  }

  // Add a logo and direct Careers entry inside the mobile overlay, matching the supplied reference.
  if (nav && !nav.querySelector(".mobile-menu-brand")) {
    const sourceLogo = document.querySelector("header .logo-brand");
    if (sourceLogo) {
      const mobileLogo = sourceLogo.cloneNode(true);
      mobileLogo.classList.add("mobile-menu-brand");
      mobileLogo.style.display = "none";
      mobileLogo.setAttribute("aria-label", "SHAMS Business Services");
      nav.insertBefore(mobileLogo, nav.firstChild);
    }
  }
  if (nav && !nav.querySelector(".mobile-careers-link")) {
    const links = nav.querySelector(".navlinks");
    if (links) {
      const careers = document.createElement("a");
      careers.className = "mobile-careers-link";
      careers.href = "/careers/";
      careers.textContent = "Careers";
      links.appendChild(careers);
    }
  }

  // The desktop navigation uses the header logo only. Do not clone a second logo into the nav bar.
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
    menuButton.textContent = "";
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeMobileMenu();
  });
  document.addEventListener("click", event => {
    if (nav?.classList.contains("mobile-open")) {
      const target = event.target;
      if (target instanceof Element && !target.closest("header, :is(body > nav, header > nav)")) closeMobileMenu();
    }
  });

  // Desktop navigation follows the supplied reference: open menus on pointer hover.
  document.querySelectorAll(":is(body > nav, header > nav) .drop").forEach(drop => {
    drop.addEventListener("mouseenter", () => {
      if (window.innerWidth <= 900) return;
      document.querySelectorAll(":is(body > nav, header > nav) .drop").forEach(other => {
        if (other !== drop) {
          other.classList.remove("open", "click-closed");
          other.dataset.menuOpen = "false";
          other.querySelector(":scope > button")?.setAttribute("aria-expanded", "false");
        }
      });
      drop.classList.add("open");
      drop.classList.remove("click-closed");
      drop.dataset.menuOpen = "true";
      drop.querySelector(":scope > button")?.setAttribute("aria-expanded", "true");
      drop.querySelector(":scope > .dropdown")?.style.removeProperty("display");
    });
    drop.addEventListener("mouseleave", () => {
      if (window.innerWidth <= 900) return;
      drop.classList.remove("open", "click-closed");
      drop.dataset.menuOpen = "false";
      drop.querySelector(":scope > button")?.setAttribute("aria-expanded", "false");
    });
  });

  document.querySelectorAll(":is(body > nav, header > nav) .subdrop").forEach(subdrop => {
    subdrop.addEventListener("mouseenter", () => {
      if (window.innerWidth > 900) subdrop.classList.add("open");
    });
    subdrop.addEventListener("mouseleave", () => {
      if (window.innerWidth > 900) subdrop.classList.remove("open");
    });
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

  // Services category interaction is handled once by the canonical data-service-panel handler above.

  // Keep the selected service highlighted after navigation.
  const currentPath = (window.location.pathname.replace(/\/+$/, "").split("/").pop() || "index").toLowerCase();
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
        if (menuButton) menuButton.textContent = "";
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

  document.addEventListener("submit", event => {
    const form = event.target;
    if (form instanceof HTMLFormElement && form.matches(".service-quick-form")) {
      event.preventDefault();
      sendToWhatsApp(form);
    }
  });

  ["enquiry", "quick-enquiry", "page-enquiry"].forEach(id => {
    const form = document.getElementById(id);
    form?.addEventListener("submit", event => {
      event.preventDefault();
      sendToWhatsApp(form);
    });
  });

  // Keep the HTML footer intact so the shared footer CSS and social links remain active.

  document.querySelectorAll(".year").forEach(node => node.textContent = new Date().getFullYear());
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();

/* Use the complete SHAMS brand logo, including service descriptors and tagline. */
document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll(".logo-brand img").forEach(function (logo) {
    logo.src = "/SHAMS-original-logo-transparent-HD.png?v=20261227-logo-clean-v10";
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

/* SHAMS QUALITY PASS V75 — load premium typefaces where absent and avoid placeholder social destinations. */
(function(){
  if(!document.querySelector('link[href*="fonts.googleapis.com/css2?family=DM+Sans"]')){
    const fontLink=document.createElement("link");
    fontLink.rel="stylesheet";
    fontLink.href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap";
    document.head.appendChild(fontLink);
  }
  function cleanPlaceholderSocialLinks(){
    document.querySelectorAll("footer .shams-footer-social a").forEach(function(link){
      const url=(link.getAttribute("href")||"").replace(/\/$/,"");
      if(["https://www.facebook.com","https://www.linkedin.com","https://www.youtube.com","https://www.tiktok.com"].includes(url)){
        link.remove();
      }
    });
  }
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",cleanPlaceholderSocialLinks,{once:true});
  else cleanPlaceholderSocialLinks();
})();


/* SHAMS New Year 2027 live countdown — Dubai local time */
(function(){
  function addNewYearCountdown(){
    const header=document.querySelector("header");
    if(!header) { window.setTimeout(addNewYearCountdown,150); return; }
    if(header.querySelector(".shams-newyear-countdown")) return;
    const box=document.createElement("div");
    box.className="shams-newyear-countdown";
    box.setAttribute("role","timer");
    box.setAttribute("aria-label","New Year offer closing countdown, Dubai time");
    // Inline placement guarantees visibility even if a mobile stylesheet is stale.
    box.style.cssText="position:relative!important;inset:auto!important;transform:none!important;z-index:2!important;display:flex!important;align-items:center!important;justify-content:center!important;visibility:visible!important;opacity:1!important;width:100%!important;max-width:100%!important;box-sizing:border-box!important;white-space:nowrap!important;";
    box.innerHTML='<span class="ny-label">NEW YEAR OFFER</span><span class="ny-year">ENDS 2027</span><span class="ny-units"><span class="ny-unit"><strong data-ny-days>00</strong><small>Days</small></span><span class="ny-unit"><strong data-ny-hours>00</strong><small>Hours</small></span><span class="ny-unit"><strong data-ny-minutes>00</strong><small>Mins</small></span><span class="ny-unit"><strong data-ny-seconds>00</strong><small>Secs</small></span></span>';
    header.insertBefore(box,header.firstChild);
    const target=Date.parse("2027-01-01T00:00:00+04:00");
    const pad=n=>String(n).padStart(2,"0");
    function tick(){
      let remaining=Math.max(0,target-Date.now());
      const days=Math.floor(remaining/86400000); remaining%=86400000;
      const hours=Math.floor(remaining/3600000); remaining%=3600000;
      const minutes=Math.floor(remaining/60000); remaining%=60000;
      const seconds=Math.floor(remaining/1000);
      box.querySelector("[data-ny-days]").textContent=pad(days);
      box.querySelector("[data-ny-hours]").textContent=pad(hours);
      box.querySelector("[data-ny-minutes]").textContent=pad(minutes);
      box.querySelector("[data-ny-seconds]").textContent=pad(seconds);
      if(target<=Date.now()) box.querySelector(".ny-label").textContent="OFFER CLOSED";
    }
    tick(); window.setInterval(tick,1000);
  }
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",addNewYearCountdown,{once:true});
  else addNewYearCountdown();
})();
