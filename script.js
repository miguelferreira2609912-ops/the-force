// JOGADORES THE FORCE
const players = [
  { name: "𝑳𝒐𝒑𝒆𝒛", division: "🐦‍🔥┆ᗞIᐯ 𝑻𝒉𝒆 𝑭𝒐𝒓𝒄𝒆 1", bounty: "23M", status: "AUSENTE" },
  { name: "( 𝓑𝓲𝓰_𝓢𝓸𝓷𝓲𝓬 ❄✝", division: "🐦‍🔥┆ᗞIᐯ 𝑻𝒉𝒆 𝑭𝒐𝒓𝒄𝒆 1", bounty: "30M", status: "AUSENTE" },
  { name: "Ch4v3$", division: "🐦‍🔥┆ᗞIᐯ 𝑻𝒉𝒆 𝑭𝒐𝒓𝒄𝒆 1", bounty: "30M", status: "AUSENTE" },
  { name: "Vexor", division: "⚡┆ᗞIᐯ 𝑻𝒉𝒆 𝑭𝒐𝒓𝒄𝒆 3", bounty: "9M", status: "AUSENTE" },
  
];

const rankingBody = document.getElementById("rankingBody");
const searchInput = document.getElementById("playerSearch");
const emptyState = document.getElementById("emptyState");

let currentFilter = "all";

// Converter Bounty
function convertBounty(value) {
  const number = parseFloat(value);

  if (isNaN(number)) return 0;

  if (value.endsWith("B")) return number * 1000000000;
  if (value.endsWith("M")) return number * 1000000;
  if (value.endsWith("K")) return number * 1000;

  return number;
}

// Proteger textos
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

// Mostrar ranking
function renderRanking() {
  const term = searchInput.value.trim().toLowerCase();

  const filtered = players
    .filter(player =>
      currentFilter === "all" ||
      player.division === currentFilter
    )
    .filter(player =>
      player.name.toLowerCase().includes(term)
    )
    .sort((a, b) =>
      convertBounty(b.bounty) - convertBounty(a.bounty)
    );

  rankingBody.innerHTML = filtered.map((player, index) => `
    <tr>
      <td>${String(index + 1).padStart(2, "0")}</td>
      <td>${escapeHTML(player.name)}</td>
      <td><span class="badge">${escapeHTML(player.division)}</span></td>
      <td>${escapeHTML(player.bounty)} Bounty</td>
      <td><span class="status">● ${escapeHTML(player.status)}</span></td>
    </tr>
  `).join("");

  emptyState.hidden = filtered.length > 0;
}

// Filtros
document.querySelectorAll(".tab").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector(".tab.active")?.classList.remove("active");
    button.classList.add("active");

    currentFilter = button.dataset.filter;
    renderRanking();
  });
});

// Pesquisa
searchInput.addEventListener("input", renderRanking);

// Menu mobile
document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("mainNav").classList.toggle("open");
});

document.querySelectorAll("#mainNav a").forEach(link => {
  link.addEventListener("click", () => {
    document.getElementById("mainNav").classList.remove("open");
  });
});

// Iniciar
renderRanking();