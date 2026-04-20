// Render matrix
const grid = document.getElementById("matrix-grid");

function scoreSquares(n) {
  let sq = "";
  for (let i = 0; i < 4; i++) {
    sq += `<span class="sq${i < n ? " on" : ""}"></span>`;
  }
  return `<div class="score" aria-label="Score ${n} of 4">${sq}</div>`;
}

function vendorCard(name, v) {
  const pill = v.tag ? `<div class="v-pill">${v.tag}</div>` : "";
  return `
    <div class="v-card">
      <div class="v-head">
        <div class="v-name">${name}</div>
        ${scoreSquares(v.score)}
      </div>
      ${pill}
      <div class="v-owner">${v.owner}</div>
      <div class="v-evid">${v.evidence}</div>
      <div class="v-swot">
        <div class="s">+ ${v.strength}</div>
        <div class="w">− ${v.weakness}</div>
      </div>
      <div class="v-cost">cost · ${v.cost}</div>
    </div>
  `;
}

function renderMatrix(filter) {
  grid.innerHTML = window.STAGES
    .filter(s => filter === "all" || s.id === filter)
    .map(s => `
      <article class="m-row" data-stage="${s.id}">
        <div class="m-head">
          <div class="m-title">${s.name}</div>
          <div class="m-stage-id">${s.id}</div>
        </div>
        <p class="m-desc">${s.description}</p>
        <div class="m-cols">
          ${vendorCard("GitHub Copilot", s.copilot)}
          ${vendorCard("JetBrains Junie", s.junie)}
        </div>
        <div class="recommendation">${s.recommendation}</div>
      </article>
    `).join("");
}

renderMatrix("all");

// Filter buttons
document.querySelectorAll(".f-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".f-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderMatrix(btn.dataset.filter);
  });
});

// Breakpoints
const bpList = document.getElementById("breakpoints-list");
bpList.innerHTML = window.BREAKPOINTS.map(b => `
  <div class="bp">
    <div class="bp-vendor">${b.vendor}</div>
    <div>
      <span class="bp-sev ${b.sev}">${b.sev === "high" ? "High" : b.sev === "med" ? "Medium" : "Low"}</span>
      <div class="bp-title">${b.title}</div>
    </div>
    <div class="bp-impact">${b.impact}</div>
    <div class="bp-fix">${b.fix}</div>
  </div>
`).join("");

// Playbook
const pbList = document.querySelector(".playbook");
pbList.innerHTML = window.PLAYBOOK.map(p => `
  <li>
    <div class="pb-title">${p.title}</div>
    <div class="pb-body">${p.body}</div>
  </li>
`).join("");

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener("click", e => {
    const href = a.getAttribute("href");
    if (href.length > 1) {
      e.preventDefault();
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});
