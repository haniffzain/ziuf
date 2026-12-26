"use strict";
(() => {
  document.documentElement.classList.add("js");
  const menu = document.getElementById("nav-toggle");
  const menuNav = document.getElementById("nav");
  menu.addEventListener("click",() => {
    const expanded = menuNav.classList.toggle("open");
    menu.setAttribute("aria-expanded",String(expanded));
  });
  menuNav.addEventListener("click",event => {
    if(event.target.closest("a")) {
      menuNav.classList.remove("open");
      menu.setAttribute("aria-expanded","false");
    }
  });
  const pages = [...document.querySelectorAll(".page")];
  const nav = [...document.querySelectorAll("#nav a")];
  const toc = document.getElementById("toc");
  const query = document.getElementById("query");
  const results = document.getElementById("results");
  const theme = document.getElementById("theme");
  const index = pages.map(page => ({id: page.id, title: page.querySelector("h1").textContent, text: page.textContent.toLowerCase()}));
  const slug = value => value.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
  pages.forEach(page => page.querySelectorAll("h2").forEach((heading,i) => { heading.id = page.id + "--" + slug(heading.textContent) + "-" + (i+1); }));
  function route() {
    const hash = location.hash.slice(1);
    const id = hash.split("--")[0];
    const current = pages.find(page => page.id === id) || pages[0];
    pages.forEach(page => {page.hidden = page !== current;});
    nav.forEach(link => link.getAttribute("href") === "#" + current.id ? link.setAttribute("aria-current","page") : link.removeAttribute("aria-current"));
    document.title = current.querySelector("h1").textContent + " | ZORXFY Wiki";
    toc.replaceChildren();
    current.querySelectorAll("h2").forEach(heading => {
      const link = document.createElement("a");
      link.href = "#" + heading.id;
      link.textContent = heading.textContent;
      toc.append(link);
    });
    const target = hash.includes("--") ? document.getElementById(hash) : null;
    if (target && current.contains(target)) target.scrollIntoView();
    else window.scrollTo(0,0);
  }
  function search() {
    const terms = query.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    results.replaceChildren();
    results.hidden = terms.length === 0;
    if (!terms.length) return;
    const matches = index.filter(item => terms.every(term => item.text.includes(term)));
    if (!matches.length) {
      const p = document.createElement("p"); p.textContent = "No matching articles."; results.append(p);
    }
    matches.forEach(item => {
      const a = document.createElement("a"); a.href = "#" + item.id; a.textContent = item.title; results.append(a);
    });
  }
  query.addEventListener("input",search);
  query.addEventListener("keydown",event => {
    if (event.key === "Escape") {query.value = "";search();}
    if (event.key === "Enter") {const first = results.querySelector("a");if(first){event.preventDefault();first.click();}}
  });
  results.addEventListener("click",event => {if(event.target.closest("a")) {query.value = "";search();}});
  theme.addEventListener("click",() => {
    const root = document.documentElement;
    const isDark = root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
    root.dataset.theme = isDark ? "light" : "dark";
    theme.setAttribute("aria-label",isDark ? "Switch to dark theme" : "Switch to light theme");
  });
  window.addEventListener("hashchange",route);
  route();
})();