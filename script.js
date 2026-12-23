/* SHAMS website interactions */
(() => {
  // SHAMS official logo as the browser tab favicon.
  const favicon = document.createElement("link");
  favicon.rel = "icon";
  favicon.type = "image/png";
  favicon.href = "/shams-logo.png?v=shams-favicon-20261223";
  document.head.appendChild(favicon);
  const appleIcon = document.createElement("link");
  appleIcon.rel = "apple-touch-icon";
  appleIcon.href = "/shams-logo.png?v=shams-favicon-20261223";
  document.head.appendChild(appleIcon);

  const WA_NUMBER = "971588853354";
  const pageName = (window.location.pathname.split("/").pop() || "index.html").replace(/\.html$/i, "").toLowerCase();
  if (pageName && pageName !== "index") document.body.classList.add("page-" + pageName);

  const nav = document.querySelector("header nav");
  const menuButton = document.querySelector(".hamb");

  menuButton?.addEventListener("click", () => {
    const open = nav?.classList.toggle("mobile-open") ?? false;
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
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

  document.querySelectorAll(".year").forEach(node => node.textContent = new Date().getFullYear());
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();