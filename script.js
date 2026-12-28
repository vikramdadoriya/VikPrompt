
const prompts = [
  {
    title: "Royal Portrait",
    category: "Portrait",
    text: "Create a highly detailed professional portrait, cinematic soft lighting, natural skin texture, elegant composition, 85mm photography, premium editorial quality."
  },
  {
    title: "Dark Cinematic",
    category: "Cinematic",
    text: "A dramatic cinematic scene, deep shadows, atmospheric lighting, moody environment, volumetric light rays, film grain, professional movie still."
  },
  {
    title: "Anime Hero",
    category: "Anime",
    text: "A mysterious anime hero, beautifully detailed expressive eyes, dynamic composition, dramatic lighting, intricate outfit, high quality anime illustration."
  },
  {
    title: "Luxury Fashion",
    category: "Fashion",
    text: "Luxury fashion editorial photography, elegant modern outfit, studio lighting, premium magazine aesthetic, sophisticated background, professional composition."
  },
  {
    title: "3D Character",
    category: "3D Art",
    text: "A charming stylized 3D character, detailed materials, beautiful soft shadows, cinematic studio lighting, polished 3D render, vibrant environment."
  },
  {
    title: "Dream Landscape",
    category: "Nature",
    text: "A breathtaking natural landscape, majestic mountains, soft golden sunlight, atmospheric clouds, realistic photography, stunning environmental details."
  }
];

let selected = "All";

const grid = document.getElementById("promptGrid");
const search = document.getElementById("search");
const count = document.getElementById("count");

function renderPrompts() {
  const query = search.value.toLowerCase();

  const filtered = prompts.filter(p =>
    (selected === "All" || p.category === selected) &&
    (p.title.toLowerCase().includes(query) ||
     p.text.toLowerCase().includes(query) ||
     p.category.toLowerCase().includes(query))
  );

  count.textContent = filtered.length + " Prompts";

  grid.innerHTML = filtered.length
    ? filtered.map((p, i) => `
      <article class="prompt-card">
        <span class="prompt-label">${p.category.toUpperCase()}</span>
        <h3>${p.title}</h3>
        <p>${p.text}</p>
        <button class="copy-btn" data-index="${i}">
          Copy Prompt ↗
        </button>
      </article>
    `).join("")
    : '<p class="empty">No prompts found. Try another search.</p>';

  grid.querySelectorAll(".copy-btn").forEach(btn => {
    btn.addEventListener("click", async () => {
      const original = filtered[Number(btn.dataset.index)];
      try {
        await navigator.clipboard.writeText(original.text);
        btn.textContent = "✓ Copied!";
      } catch {
        btn.textContent = "Copy unavailable";
      }
    });
  });
}

document.querySelectorAll(".category").forEach(btn => {
  btn.addEventListener("click", () => {
    selected = btn.dataset.category;
    document.querySelectorAll(".category").forEach(b =>
      b.classList.remove("active")
    );
    btn.classList.add("active");
    renderPrompts();
  });
});

search.addEventListener("input", renderPrompts);

renderPrompts();
