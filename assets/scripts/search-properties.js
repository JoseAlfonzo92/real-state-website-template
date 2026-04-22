//Property Search
document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("search");
  const searchButton = document.getElementById("btn-search");
  const propertyCards = Array.from(document.querySelectorAll(".property-card"));

  // Convert property cards into searchable objects
  const properties = propertyCards.map(card => ({
    element: card,
    title: (card.dataset.title || "").toLowerCase(),
    city: (card.dataset.city || "").toLowerCase(),
    type: (card.dataset.type || "").toLowerCase(),
    price: (card.dataset.price || "").toLowerCase()
  }));

  // Initialize Fuse.js for fuzzy search
  const fuse = new Fuse(properties, {
    keys: ["title", "city", "type", "price"],
    threshold: 0.4 // Adjust sensitivity (0 = exact, 1 = very loose)
  });

  // Function to update property visibility
  function updateResults(query) {
    const normalized = query.trim().toLowerCase();

    if (!normalized) {
      // Show all properties if search is empty
      propertyCards.forEach(card => (card.style.display = "block"));
      return;
    }

    // Perform fuzzy search
    const results = fuse.search(normalized);
    const matched = results.map(r => r.item.element);

    // Update visibility
    propertyCards.forEach(card => {
      card.style.display = matched.includes(card) ? "block" : "none";
    });
  }

  // Live filtering
  searchInput.addEventListener("input", e => updateResults(e.target.value));

  // Button click triggers search too
  searchButton.addEventListener("click", () => updateResults(searchInput.value));
});
