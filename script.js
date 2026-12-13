const USER = "sherzodjonjorayev374-alt";
const grid = document.getElementById("projects"), filters = document.getElementById("filters");
const LANG_COLORS = { Python: "#3776ab", JavaScript: "#f7df1e", TypeScript: "#3178c6", HTML: "#e34f26" };
let repos = [];

async function load() {
  try {
    const r = await fetch(`https://api.github.com/users/${USER}/repos?per_page=100&sort=updated`);
    repos = (await r.json()).filter(x => !x.fork && x.name !== USER && x.name !== `${USER}.github.io`);
    const langs = ["All", ...new Set(repos.map(x => x.language).filter(Boolean))];
    filters.innerHTML = langs.map((l, i) => `<button class="chip${i ? "" : " active"}" data-l="${l}">${l}</button>`).join("");
    filters.onclick = e => {
      if (!e.target.dataset.l) return;
      filters.querySelectorAll(".chip").forEach(c => c.classList.toggle("active", c === e.target));
      render(e.target.dataset.l);
    };
    render("All");
    document.getElementById("repo-count").textContent = repos.length;
  } catch {
    grid.innerHTML = '<p class="muted">Could not load projects — see them on <a href="https://github.com/' + USER + '">GitHub</a>.</p>';
  }
}

function render(lang) {
  grid.innerHTML = repos.filter(x => lang === "All" || x.language === lang).map(x => `
    <a class="card reveal" href="${x.html_url}" target="_blank" rel="noopener">
      <h3>${x.name.replace(/-/g, " ")}</h3>
      <p>${x.description || ""}</p>
      <div class="tags">${(x.topics || []).slice(0, 4).map(t => `<span>${t}</span>`).join("")}</div>
      <div class="meta"><i style="background:${LANG_COLORS[x.language] || "#888"}"></i>${x.language || "—"} · ★ ${x.stargazers_count}</div>
    </a>`).join("");
  observe();
}

function observe() {
  const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add("show")), { threshold: 0.1 });
  document.querySelectorAll(".reveal").forEach(el => io.observe(el));
}

const roles = ["AI / ML Developer", "Computer Vision", "Python Engineer", "Bot & Automation Builder"];
let ri = 0, ci = 0, del = false;
(function type() {
  const el = document.getElementById("typed"), w = roles[ri];
  el.textContent = w.slice(0, ci);
  if (!del && ci++ === w.length) { del = true; return setTimeout(type, 1400); }
  if (del && ci-- === 0) { del = false; ri = (ri + 1) % roles.length; }
  setTimeout(type, del ? 40 : 80);
})();

document.getElementById("year").textContent = new Date().getFullYear();
observe();
load();
