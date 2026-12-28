
const library = {
  Portrait: {
    photos: [
      "photo-1500648767791-00dcc994a43e",
      "photo-1506794778202-cad84cf45f1d",
      "photo-1534528741775-53994a69daeb",
      "photo-1507003211169-0a1dd7228f2d",
      "photo-1531123897727-8f129e1688ce"
    ],
    styles: [
      "Royal Portrait", "Studio Portrait", "Golden Hour Portrait",
      "Street Portrait", "Vintage Portrait", "Editorial Portrait",
      "Black and White Portrait", "Luxury Portrait", "Minimal Portrait",
      "Dramatic Portrait", "Soft Light Portrait", "Fashion Portrait",
      "Classic Gentleman", "Dreamy Portrait", "Moody Portrait",
      "Artistic Portrait", "Professional Headshot", "Neon Portrait",
      "Monochrome Portrait", "Cinematic Face"
    ],
    details: "highly detailed realistic portrait, natural skin texture, expressive eyes, professional 85mm photography, beautiful composition, premium editorial quality"
  },

  Cinematic: {
    photos: [
      "photo-1519608487953-e999c86e7455",
      "photo-1478720568477-152d9b164e26",
      "photo-1509316785289-025f5b846b35",
      "photo-1519608487953-e999c86e7455",
      "photo-1464822759023-fed622ff2c3b"
    ],
    styles: [
      "Dark Cinematic", "Rainy Night", "Cyberpunk City",
      "Desert Movie Scene", "Epic Mountains", "Midnight City",
      "Lonely Road", "Apocalyptic World", "Neon Streets",
      "Space Adventure", "Golden Sunset Scene", "Mysterious Forest",
      "Dark Castle", "Stormy Ocean", "Futuristic World",
      "Action Movie Scene", "Dream Sequence", "Foggy Streets",
      "Sci-Fi Laboratory", "Epic Adventure"
    ],
    details: "cinematic movie still, dramatic atmosphere, volumetric lighting, deep shadows, professional film color grading, atmospheric environment, ultra detailed composition"
  },

  Anime: {
    photos: [
      "photo-1578632767115-351597cf2477",
      "photo-1614583225154-5fcdda07019e",
      "photo-1519608487953-e999c86e7455",
      "photo-1578632767115-351597cf2477",
      "photo-1614583225154-5fcdda07019e"
    ],
    styles: [
      "Anime Hero", "Anime Warrior", "Anime Sunset",
      "Anime City", "Fantasy Anime", "Anime School",
      "Anime Villain", "Anime Samurai", "Anime Girl",
      "Anime Boy", "Magical Anime", "Anime Adventure",
      "Anime Cyberpunk", "Anime Forest", "Anime Galaxy",
      "Anime Detective", "Anime Knight", "Anime Spirit",
      "Anime Winter", "Anime Dream World"
    ],
    details: "beautiful Japanese anime illustration, expressive character design, intricate details, vibrant colors, dramatic lighting, professional anime artwork"
  },

  Fashion: {
    photos: [
      "photo-1539109136881-3be0616acf4b",
      "photo-1529139574466-a303027c1d8b",
      "photo-1515886657613-9f3515b0c78f",
      "photo-1523398002811-999ca8dec234",
      "photo-1534528741775-53994a69daeb"
    ],
    styles: [
      "Luxury Fashion", "Streetwear Style", "Classic Gentleman",
      "Modern Editorial", "Minimal Fashion", "Urban Fashion",
      "Black Outfit", "Formal Fashion", "Casual Style",
      "Premium Magazine", "Winter Fashion", "Summer Fashion",
      "Sporty Fashion", "Vintage Clothing", "Designer Outfit",
      "Monochrome Look", "Smart Casual", "Luxury Street Style",
      "Studio Fashion", "Runway Editorial"
    ],
    details: "premium fashion editorial photography, stylish modern outfit, sophisticated styling, professional studio lighting, luxury magazine aesthetic, sharp realistic details"
  },

  "3D Art": {
    photos: [
      "photo-1634017839464-5c339ebe3cb4",
      "photo-1485827404703-89b55fcc595e",
      "photo-1462331940025-496dfbfc7564",
      "photo-1600210492486-724fe5c67fb0",
      "photo-1550745165-9bc0b252726f"
    ],
    styles: [
      "3D Character", "Cute 3D Robot", "Fantasy 3D World",
      "Modern 3D Room", "Collectible 3D Toy", "3D Animal",
      "3D Superhero", "3D Cartoon", "3D Architecture",
      "3D Space Station", "3D Fantasy Castle", "3D Car",
      "3D Food Art", "3D Miniature World", "3D Mascot",
      "3D Futuristic City", "3D Abstract Art", "3D Creature",
      "3D Product Render", "3D Dream Island"
    ],
    details: "high quality stylized 3D render, realistic materials, detailed geometry, beautiful reflections, cinematic studio lighting, soft shadows, polished professional rendering"
  },

  Nature: {
    photos: [
      "photo-1470770841072-f978cf4d019e",
      "photo-1464822759023-fed622ff2c3b",
      "photo-1448375240586-882707db888b",
      "photo-1507525428034-b723cf961d3e",
      "photo-1472120435266-53107fd0c44a"
    ],
    styles: [
      "Dream Landscape", "Mountain View", "Magical Forest",
      "Ocean Paradise", "Golden Sunset", "Snowy Mountains",
      "Green Valley", "Waterfall Paradise", "Desert Landscape",
      "Misty Morning", "Tropical Island", "Autumn Forest",
      "Peaceful Lake", "Starry Night", "Beautiful Countryside",
      "Wildlife Photography", "Flower Garden", "Rainy Nature",
      "Northern Lights", "Hidden Paradise"
    ],
    details: "breathtaking natural scenery, realistic environmental details, beautiful atmospheric lighting, professional landscape photography, balanced composition, stunning colors"
  }
};

const allPrompts = [];
let nextId = 1;

Object.entries(library).forEach(([category, data]) => {
  data.styles.forEach((title, index) => {
    const fullPrompt =
      `${title}, ${data.details}, ` +
      `high quality, refined details, visually stunning composition, ` +
      `professional color grading, 4K resolution.`;

    allPrompts.push({
      id: nextId++,
      category,
      title,
      description: fullPrompt,
      image:
        `https://images.unsplash.com/${data.photos[index % data.photos.length]}` +
        `?auto=format&fit=crop&w=900&q=85`
    });
  });
});

let activeCategory = "All";
let searchText = "";
let showFavourites = false;

let favourites = [];

try {
  favourites = JSON.parse(
    localStorage.getItem("vikprompt-favourites") || "[]"
  );
  if (!Array.isArray(favourites)) favourites = [];
} catch {
  favourites = [];
}

document.body.innerHTML = `
<style>
*{box-sizing:border-box}
body{margin:0;background:#090811;color:#f8f7ff;font-family:Arial,sans-serif}
button,input{font:inherit}
.vp-nav{height:75px;border-bottom:1px solid #29243a;display:flex;align-items:center;justify-content:space-between;padding:0 6%;position:sticky;top:0;background:#0b0914;z-index:5}
.vp-logo{font-size:27px;font-weight:900;color:white}
.vp-logo span{color:#ad88ff}
.vp-links{display:flex;gap:28px}
.vp-links a{color:#c5bfd5;text-decoration:none}
.vp-hero{text-align:center;padding:65px 20px 45px;background:radial-gradient(ellipse at top,#352052,#090811 85%)}
.vp-tag{color:#bd9aff;letter-spacing:3px;font-size:12px}
.vp-hero h1{font-size:clamp(38px,6vw,65px);margin:17px 0}
.vp-hero h1 span{color:#ad87ff}
.vp-hero p{color:#aaa3bc;line-height:1.7}
.vp-explore{background:#a985ff;border:0;padding:14px 25px;border-radius:10px;font-weight:bold;cursor:pointer}
.vp-main{max-width:1250px;margin:auto;padding:35px 22px}
.vp-tools{display:flex;gap:12px;margin-bottom:22px}
.vp-search{flex:1;background:#171423;border:1px solid #302940;border-radius:12px;padding:17px;color:white;outline:none;min-width:0}
.vp-fav{background:#211a30;color:white;border:1px solid #51406b;border-radius:10px;padding:0 18px;cursor:pointer}
.vp-cats{display:flex;gap:10px;flex-wrap:wrap;margin:25px 0}
.vp-cat{padding:11px 18px;background:#171423;color:#c7bfd8;border:1px solid #302940;border-radius:10px;cursor:pointer}
.vp-cat.active{background:#a17aff;color:#100b1b}
.vp-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:22px}
.vp-card{background:#171422;border:1px solid #302a40;border-radius:16px;overflow:hidden;transition:.25s}
.vp-card:hover{transform:translateY(-5px);border-color:#a17aff}
.vp-card img{width:100%;height:220px;object-fit:cover;display:block;background:#211a30}
.vp-card-body{padding:19px}
.vp-label{font-size:11px;color:#b18aff;letter-spacing:2px;font-weight:bold}
.vp-card h3{margin:12px 0}
.vp-card p{font-size:14px;color:#aaa3bc;line-height:1.7;min-height:70px}
.vp-actions{display:flex;gap:10px}
.vp-copy,.vp-details{flex:1;padding:12px 7px;border-radius:9px;cursor:pointer;font-weight:bold}
.vp-copy{background:#302044;border:1px solid #7656a0;color:white}
.vp-details{background:#211c30;border:1px solid #413651;color:#d5c5ff}
.vp-heart{float:right;background:#292039;color:white;border:1px solid #4c3a63;border-radius:9px;padding:8px;cursor:pointer}
.vp-heart.saved{color:#ff75a8}
.vp-empty{text-align:center;padding:70px 10px;color:#aaa}
.vp-footer{text-align:center;padding:35px;color:#9189a5;border-top:1px solid #29243a}
.vp-credit{position:fixed;right:0;top:42%;writing-mode:vertical-rl;transform:rotate(180deg);background:#20162e;border:1px solid #a985ff;padding:17px 10px;border-radius:10px 0 0 10px;font-size:11px;letter-spacing:2px;color:white;z-index:4}
.vp-modal{position:fixed;inset:0;background:#000c;display:none;align-items:center;justify-content:center;padding:20px;z-index:10}
.vp-modal-box{background:#191526;border:1px solid #7355a2;border-radius:16px;padding:25px;max-width:550px;width:100%;max-height:85vh;overflow:auto}
.vp-modal-box img{width:100%;height:220px;object-fit:cover;border-radius:10px}
.vp-modal-box p{color:#c0b7d0;line-height:1.7}
.vp-close{float:right;background:#30233e;color:white;border:0;padding:9px 14px;border-radius:8px;cursor:pointer}
@media(max-width:850px){.vp-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.vp-links{display:none}}
@media(max-width:550px){.vp-grid{grid-template-columns:1fr}.vp-tools{flex-wrap:wrap}.vp-fav{padding:14px}.vp-credit{font-size:9px}}
</style>

<header class="vp-nav">
 <div class="vp-logo">Vik<span>Prompt.</span></div>
 <nav class="vp-links">
  <a href="#home">Home</a>
  <a href="#categories">Categories</a>
  <a href="#explore">Explore</a>
 </nav>
 <button class="vp-explore" onclick="document.getElementById('explore').scrollIntoView()">Explore Prompts ↗</button>
</header>

<section class="vp-hero" id="home">
 <div class="vp-tag">YOUR CREATIVE WORLD STARTS HERE</div>
 <h1>Imagine. Create. <span>Inspire.</span></h1>
 <p>Discover 120 creative AI image prompts for your next masterpiece.</p>
 <button class="vp-explore" onclick="document.getElementById('explore').scrollIntoView()">Discover Prompts ↓</button>
</section>

<main class="vp-main" id="explore">
 <h2>Explore Prompts</h2>
 <div class="vp-tools">
  <input class="vp-search" id="vpSearch" placeholder="⌕ Search prompts, styles or categories...">
  <button class="vp-fav" id="vpFav">♡ Favourites</button>
 </div>
 <div class="vp-cats" id="categories"></div>
 <div style="color:#aaa3bc;margin:15px 0" id="vpCount"></div>
 <div class="vp-grid" id="vpGrid"></div>
 <div class="vp-empty" id="vpEmpty" style="display:none">No prompts found. Try another search.</div>
</main>

<div class="vp-credit">MADE BY &nbsp; VIKRAM DADORIYA</div>

<footer class="vp-footer">
 <div class="vp-logo">Vik<span>Prompt.</span></div>
 <p>Made with creativity by Vikram Dadoriya.</p>
 <small>© 2026 VikPrompt. All rights reserved.</small>
</footer>

<div class="vp-modal" id="vpModal">
 <div class="vp-modal-box" id="vpModalContent"></div>
</div>
`;

const grid = document.getElementById("vpGrid");
const catBox = document.getElementById("categories");

function renderCategories() {
  const names = ["All", ...Object.keys(library)];

  catBox.innerHTML = names.map(name => `
    <button class="vp-cat ${activeCategory === name ? "active" : ""}"
      data-category="${name}">
      ${name === "All" ? "All Prompts" : name}
    </button>
  `).join("");

  catBox.querySelectorAll("button").forEach(button => {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.category;
      renderCategories();
      renderPrompts();
    });
  });
}

function renderPrompts() {
  const filtered = allPrompts.filter(item => {
    const categoryMatch =
      activeCategory === "All" || item.category === activeCategory;

    const searchMatch =
      `${item.title} ${item.description} ${item.category}`
        .toLowerCase().includes(searchText.toLowerCase());

    const favouriteMatch =
      !showFavourites || favourites.includes(item.id);

    return categoryMatch && searchMatch && favouriteMatch;
  });

  document.getElementById("vpCount").textContent =
    `Showing ${filtered.length} of ${allPrompts.length} prompts`;

  document.getElementById("vpEmpty").style.display =
    filtered.length ? "none" : "block";

  grid.innerHTML = filtered.map(item => `
    <article class="vp-card">
      <img src="${item.image}"
        alt="${item.title} preview"
        loading="lazy">
      <div class="vp-card-body">
        <span class="vp-label">${item.category.toUpperCase()}</span>

        <button class="vp-heart ${favourites.includes(item.id) ? "saved" : ""}"
          data-heart="${item.id}">
          ${favourites.includes(item.id) ? "♥" : "♡"}
        </button>

        <h3>${item.title}</h3>
        <p>${item.description}</p>

        <div class="vp-actions">
          <button class="vp-copy" data-copy="${item.id}">Copy Prompt ↗</button>
          <button class="vp-details" data-details="${item.id}">Details</button>
        </div>
      </div>
    </article>
  `).join("");

  grid.querySelectorAll("[data-copy]").forEach(button => {
    button.addEventListener("click", () =>
      copyPrompt(Number(button.dataset.copy))
    );
  });

  grid.querySelectorAll("[data-heart]").forEach(button => {
    button.addEventListener("click", () =>
      toggleFavourite(Number(button.dataset.heart))
    );
  });

  grid.querySelectorAll("[data-details]").forEach(button => {
    button.addEventListener("click", () =>
      showDetails(Number(button.dataset.details))
    );
  });
}

async function copyPrompt(id) {
  const item = allPrompts.find(p => p.id === id);
  if (!item) return;

  try {
    await navigator.clipboard.writeText(item.description);
    alert("Prompt copied successfully! ✨");
  } catch {
    const area = document.createElement("textarea");
    area.value = item.description;
    document.body.appendChild(area);
    area.select();
    document.execCommand("copy");
    area.remove();
    alert("Prompt copied! ✨");
  }
}

function toggleFavourite(id) {
  if (favourites.includes(id)) {
    favourites = favourites.filter(value => value !== id);
  } else {
    favourites.push(id);
  }

  localStorage.setItem(
    "vikprompt-favourites",
    JSON.stringify(favourites)
  );

  renderPrompts();
}

function showDetails(id) {
  const item = allPrompts.find(p => p.id === id);
  if (!item) return;

  document.getElementById("vpModalContent").innerHTML = `
    <button class="vp-close" id="vpClose">Close ✕</button>
    <img src="${item.image}" alt="${item.title}">
    <span class="vp-label">${item.category.toUpperCase()}</span>
    <h2>${item.title}</h2>
    <p>${item.description}</p>
    <button class="vp-copy" id="vpModalCopy">Copy Full Prompt ↗</button>
  `;

  document.getElementById("vpModal").style.display = "flex";
  document.getElementById("vpClose").onclick = closeModal;
  document.getElementById("vpModalCopy").onclick = () => copyPrompt(id);
}

function closeModal() {
  document.getElementById("vpModal").style.display = "none";
}

document.getElementById("vpModal").addEventListener("click", event => {
  if (event.target.id === "vpModal") closeModal();
});

document.getElementById("vpSearch").addEventListener("input", event => {
  searchText = event.target.value;
  renderPrompts();
});

document.getElementById("vpFav").addEventListener("click", () => {
  showFavourites = !showFavourites;

  document.getElementById("vpFav").textContent =
    showFavourites ? "♥ Show All" : "♡ Favourites";

  renderPrompts();
});

renderCategories();
renderPrompts();

console.log("VikPrompt: 120 prompts loaded successfully!");
