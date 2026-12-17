
/* Robust navigation controls */
const siteNav=document.querySelector("header nav");
const menuButton=document.querySelector(".hamb");
menuButton?.addEventListener("click",()=>{const open=siteNav.classList.toggle("mobile-open");menuButton.setAttribute("aria-expanded",String(open));});
document.querySelectorAll("header nav .drop > button").forEach(button=>button.addEventListener("click",event=>{if(window.innerWidth<=900){event.preventDefault();button.parentElement.classList.toggle("open");}}));
document.querySelectorAll("header nav .mega-cat").forEach(button=>button.addEventListener("click",()=>{const root=button.closest(".service-mega");root.querySelectorAll(".mega-cat").forEach(item=>item.classList.toggle("active",item===button));root.querySelectorAll(".mega-panel").forEach(panel=>panel.classList.toggle("active",panel.id===button.dataset.panel));}));
document.querySelectorAll("header nav a").forEach(link=>link.addEventListener("click",()=>{if(window.innerWidth<=900){siteNav.classList.remove("mobile-open");menuButton?.setAttribute("aria-expanded","false");}}));
