const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const cards = Array.from(document.querySelectorAll(".resource-card"));
const emptyState = document.getElementById("emptyState");
const resourceCount = document.getElementById("resourceCount");

document.getElementById("year").textContent = new Date().getFullYear();
resourceCount.textContent = `${cards.length.toString().padStart(2, "0")} Links`;

function filterResources() {
  const query = searchInput.value.trim().toLowerCase();
  const category = categoryFilter.value;
  let visible = 0;

  cards.forEach((card) => {
    const matchesText = `${card.dataset.search} ${card.innerText}`.toLowerCase().includes(query);
    const matchesCategory = category === "all" || card.dataset.category === category;
    const show = matchesText && matchesCategory;
    card.hidden = !show;
    if (show) visible++;
  });

  emptyState.hidden = visible !== 0;
}

searchInput.addEventListener("input", filterResources);
categoryFilter.addEventListener("change", filterResources);

document.getElementById("themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const dark = document.body.classList.contains("dark");
  document.getElementById("themeToggle").textContent = dark ? "☾" : "☼";
  document.getElementById("themeToggle").setAttribute("aria-label", dark ? "Switch to light appearance" : "Switch to dark appearance");
});

// Prevent accidentally opening an unconfigured placeholder link.
// Replace each YOUR_* value in index.html with the real spreadsheet URL.
cards.forEach((card) => {
  card.addEventListener("click", (event) => {
    if (card.getAttribute("href").startsWith("YOUR_")) {
      event.preventDefault();
      const resourceName = card.querySelector("h3").textContent;
      alert(`Add the actual Google Sheets / Excel sharing URL for "${resourceName}" in index.html first.`);
    }
  });
});
