
const collections = [
  {
    category: "Portrait",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=700",
    ideas: [
      "Royal Portrait", "Studio Portrait", "Golden Hour",
      "Black Background", "Vintage Portrait", "Street Portrait",
      "Luxury Headshot", "Moody Portrait", "Soft Light",
      "Editorial Portrait", "Classic Gentleman", "Dreamy Portrait",
      "Urban Portrait", "Professional Headshot", "Film Photography",
      "Dramatic Face", "Minimal Portrait", "Artistic Portrait"
    ]
  },
  {
    category: "Cinematic",
    image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=700",
    ideas: [
      "Dark Cinematic", "Movie Scene", "Rainy Night",
      "Golden Sunset", "Neon City", "Mysterious Street",
      "Epic Mountains", "Dramatic Sky", "Night Journey",
      "Film Noir", "Dream Sequence", "Urban Adventure",
      "Dark Forest", "Lonely Road", "Vintage Cinema",
      "Blue Atmosphere", "Action Scene", "Sunset Story"
    ]
  },
  {
    category: "Anime",
    image: "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=700",
    ideas: [
      "Anime Hero", "Anime Warrior", "Anime School",
      "Fantasy Character", "Anime City", "Magical World",
      "Anime Sunset", "Cyberpunk Hero", "Anime Boy",
      "Anime Girl", "Mystery Character", "Anime Forest",
      "Samurai Anime", "Fantasy Knight", "Anime Adventure",
      "Dreamy Anime", "Space Anime", "Anime Villain"
    ]
  },
  {
    category: "Fashion",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=700",
    ideas: [
      "Luxury Fashion", "Streetwear Style", "Classic Outfit",
      "Editorial Fashion", "Winter Collection", "Minimal Style",
      "Urban Fashion", "Formal Look", "Vintage Outfit",
      "Modern Gentleman", "Casual Fashion", "Runway Style",
      "Black Outfit", "Denim Fashion", "Luxury Campaign",
      "Monochrome Look", "Summer Collection", "Studio Fashion"
    ]
  },
  {
    category: "3D Art",
    image: "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=700",
    ideas: [
      "3D Character", "Cute Robot", "Fantasy Creature",
      "3D Room", "Futuristic City", "3D Toy",
      "Abstract Sculpture", "Miniature World", "3D Planet",
      "Crystal Object", "Cartoon Character", "3D Product",
      "Sci-Fi Helmet", "Fantasy Castle", "3D Avatar",
      "Neon Sculpture", "Dream House", "3D Mascot"
    ]
  },
  {
    category: "Nature",
    image: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=700",
    ideas: [
      "Dream Landscape", "Mountain Sunrise", "Green Forest",
      "Ocean Waves", "Beautiful Waterfall", "Golden Desert",
      "Snowy Mountains", "Peaceful Lake", "Flower Garden",
      "Autumn Forest", "Starry Night", "Misty Valley",
      "Tropical Beach", "Wildlife Scene", "Rainy Forest",
      "Sunset Horizon", "Spring Meadow", "Moonlit Nature"
    ]
  }
];

const prompts = [];

collections.forEach(collection => {
  collection.ideas.forEach((idea, index) => {
    prompts.push({
      id: collection.category + "-" + index,
      title: idea,
      category: collection.category,
      image: collection.image,
      text:
        "Create a stunning " + idea.toLowerCase() +
        " image. Highly detailed composition, professional visual quality, " +
        "beautiful lighting, realistic textures, carefully balanced colors, " +
        "creative atmosphere, premium photography and 4K quality."
    });
  });
});

let selected = "All";
let showFavorites = false;

const grid = document.getElementById("promptGrid");
const search = document.getElementById("search");
const count = document.getElementById("count");

let favorites = [];

try {
  favorites = JSON.parse(localStorage.getItem("vikprompt-favorites")) || [];
} catch {
  favorites = [];
}

// Create favourites filter
const searchBox = document.querySelector(".search-box");

const favButton = document.createElement("button");
favButton.className = "category";
favButton.textContent = "♡ Favourites";
favButton.style.marginBottom = "15px";
searchBox.insertAdjacentElement("afterend", favButton);

favButton.addEventListener("click", () => {
  showFavorites = !showFavorites;
  favButton.classList.toggle("active", showFavorites);
  renderPrompts();
});

// Display prompt cards
function renderPrompts() {
  const query = search.value.toLowerCase();

  const filtered = prompts.filter(p => {
    const matchesCategory =
      selected === "All" || p.category === selected;

    const matchesSearch =
      p.title.toLowerCase().includes(query) ||
      p.text.toLowerCase().includes(query) ||
      p.category.toLowerCase().includes(query);

    const matchesFavorites =
      !showFavorites || favorites.includes(p.id);

    return matchesCategory && matchesSearch && matchesFavorites;
  });

  count.textContent = filtered.length + " Prompts";

  if (!filtered.length) {
    grid.innerHTML = '<p class="empty">No prompts found!</p>';
    return;
  }

  grid.innerHTML = filtered.map(p => `
    <article class="prompt-card">

      <div class="prompt-image">
        <img
          src="${p.image}"
          alt="${p.title}"
          loading="lazy"
        >
        <span class="image-category">${p.category}</span>
      </div>

      <div class="prompt-content">
        <div class="prompt-title-row">
          <h3>${p.title}</h3>

          <button
            class="heart-btn ${favorites.includes(p.id) ? "saved" : ""}"
            data-fav="${p.id}"
            aria-label="Toggle favourite"
          >${favorites.includes(p.id) ? "♥" : "♡"}</button>
        </div>

        <p>${p.text}</p>

        <button class="copy-btn" data-copy="${p.id}">
          Copy Prompt ↗
        </button>
      </div>

    </article>
  `).join("");

  // Copy buttons
  grid.querySelectorAll("[data-copy]").forEach(btn => {
    btn.addEventListener("click", async () => {
      const prompt = prompts.find(p => p.id === btn.dataset.copy);

      try {
        await navigator.clipboard.writeText(prompt.text);
        btn.textContent = "✓ Copied!";
        setTimeout(() => {
          btn.textContent = "Copy Prompt ↗";
        }, 1500);
      } catch {
        btn.textContent = "Copy unavailable";
      }
    });
  });

  // Favourite buttons
  grid.querySelectorAll("[data-fav]").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.fav;

      if (favorites.includes(id)) {
        favorites = favorites.filter(item => item !== id);
      } else {
        favorites.push(id);
      }

      localStorage.setItem(
        "vikprompt-favorites",
        JSON.stringify(favorites)
      );

      renderPrompts();
    });
  });
}

// Category buttons
document.querySelectorAll(".category[data-category]").forEach(btn => {
  btn.addEventListener("click", () => {
    selected = btn.dataset.category;

    document.querySelectorAll(".category[data-category]")
      .forEach(b => b.classList.remove("active"));

    btn.classList.add("active");
    renderPrompts();
  });
});

// Search
search.addEventListener("input", renderPrompts);

// Start
renderPrompts();
