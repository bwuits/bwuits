const GITHUB_USERNAME = "bwuits";
const root = document.documentElement;
const themeToggle = document.getElementById("theme-toggle");
const repoGrid = document.getElementById("repo-grid");
const repoCount = document.getElementById("repo-count");
const yearEl = document.getElementById("year");

yearEl.textContent = new Date().getFullYear();

function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  themeToggle.textContent = theme === "dark" ? "☀️" : "🌙";
  localStorage.setItem("theme", theme);
}

const savedTheme = localStorage.getItem("theme") || "dark";
applyTheme(savedTheme);

themeToggle.addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(next);
});

async function loadRepos() {
  try {
    const res = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=12`
    );
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const repos = await res.json();

    repoGrid.innerHTML = "";
    if (!Array.isArray(repos) || repos.length === 0) {
      repoCount.textContent = "0 repo";
      repoGrid.innerHTML = `<p class="muted">Henüz herkese açık repo bulunamadı.</p>`;
      return;
    }

    repoCount.textContent = `${repos.length} repo`;

    repos.forEach((repo) => {
      const card = document.createElement("a");
      card.className = "repo-card";
      card.href = repo.html_url;
      card.target = "_blank";
      card.rel = "noopener noreferrer";

      const desc = repo.description || "Açıklama eklenmemiş.";
      const lang = repo.language || "—";
      const stars = repo.stargazers_count ?? 0;

      card.innerHTML = `
        <div>
          <div class="repo-name">${repo.name}</div>
          <p class="repo-desc">${desc}</p>
        </div>
        <div class="repo-meta">
          <span>${lang}</span>
          <span>★ ${stars}</span>
        </div>
      `;

      repoGrid.appendChild(card);
    });
  } catch (err) {
    repoCount.textContent = "Yüklenemedi";
    repoGrid.innerHTML = `<p class="muted">GitHub repoları şu an alınamıyor (${err.message}).</p>`;
  }
}

loadRepos();
