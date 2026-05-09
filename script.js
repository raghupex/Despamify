// ============================================================
//  Despamify Demo Site — script.js
//  Handles "Load More" with dynamic post injection
// ============================================================

const EXTRA_POSTS = [
  {
    initials: "LB", bg: "#5c7cfa",
    name: "Lena Björk", handle: "@lenabjork", time: "16h",
    caption: "Weekend hike in the mountains. No filter, no AI — just me, my boots, and way too many granola bars. 🏔️❤️",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&q=80",
    alt: "Mountain hiking trail",
    likes: "432", comments: "41", reposts: "27",
    isAI: false
  },
  {
    initials: "DM", bg: "#f6511d",
    name: "DigitalMuse", handle: "@digitalmuse", time: "17h",
    caption: "This was 100% made with AI — Midjourney + upscaled with Topaz. The concept: 'futuristic Tokyo rain at night'. Took 40 iterations to get right. Who says AI isn't creative work? 🤖🌧️ #Midjourney #AIArt #Generated",
    image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=600&q=80",
    alt: "AI generated Tokyo night",
    likes: "11.2k", comments: "934", reposts: "2.3k",
    isAI: true
  },
  {
    initials: "RM", bg: "#0ca678",
    name: "Rosa Martinez", handle: "@rosamartinez", time: "18h",
    caption: "Farmers market haul! Peaches, plums, heirloom tomatoes, and fresh basil. Summer cooking is the best cooking. 🍑🍅",
    image: "https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=600&q=80",
    alt: "Farmers market produce",
    likes: "256", comments: "33", reposts: "14",
    isAI: false
  },
  {
    initials: "AI", bg: "#7950f2",
    name: "ArtIntelligence", handle: "@artintelligence", time: "20h",
    caption: "New drop: 50 AI generated wallpapers, all made with ChatGPT + DALL·E 3 prompts I've been perfecting for 6 months. Link in bio! ✨ #AIArt #DALLE #ChatGPT #Wallpapers",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
    alt: "AI wallpaper collection",
    likes: "8.9k", comments: "712", reposts: "3.1k",
    isAI: true
  },
  {
    initials: "KW", bg: "#e64980",
    name: "Kim Wong", handle: "@kimwong", time: "22h",
    caption: "My cat Mochi discovered the laundry basket and now considers it his permanent residence. Rent negotiations are ongoing. 🐈",
    image: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=600&q=80",
    alt: "Cat in laundry basket",
    likes: "3.4k", comments: "189", reposts: "445",
    isAI: false
  },
  {
    initials: "GP", bg: "#1c7ed6",
    name: "PromptGuru", handle: "@promptguru", time: "1d",
    caption: "PSA: Stop saying AI can't make realistic hands. Here's my latest Midjourney v7 test — zero post-processing, straight from the model. 🤌🏽 The game has changed. #Midjourney #AIGenerated #MidjourneyV7",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80",
    alt: "AI generated realistic portrait",
    likes: "22.1k", comments: "1.8k", reposts: "5.6k",
    isAI: true
  }
];

let loadIndex = 0;
const BATCH_SIZE = 2;

function createPost(p, delay = 0) {
  const article = document.createElement("article");
  article.className = "post";
  article.style.animationDelay = `${delay}ms`;

  article.innerHTML = `
    <div class="post-header">
      <div class="avatar" style="background:${p.bg}">${p.initials}</div>
      <div class="post-meta">
        <span class="username">${p.name}</span>
        <span class="handle">${p.handle} · ${p.time}</span>
      </div>
      <div class="post-options">···</div>
    </div>
    <div class="post-body">
      <p class="caption">${p.caption}</p>
      ${p.image ? `<div class="post-image-wrap">
        <img src="${p.image}" alt="${p.alt}" loading="lazy">
      </div>` : ""}
    </div>
    <div class="post-footer">
      <button class="reaction-btn">❤️ ${p.likes}</button>
      <button class="reaction-btn">💬 ${p.comments}</button>
      <button class="reaction-btn">🔁 ${p.reposts}</button>
    </div>
  `;

  return article;
}

function createSkeleton() {
  const div = document.createElement("div");
  div.className = "skeleton-post";
  div.innerHTML = `
    <div class="skel-header">
      <div class="skeleton skel-avatar"></div>
      <div class="skel-meta">
        <div class="skeleton skel-name"></div>
        <div class="skeleton skel-handle"></div>
      </div>
    </div>
    <div class="skeleton skel-caption"></div>
    <div class="skeleton skel-caption-short"></div>
    <div class="skeleton skel-image"></div>
  `;
  return div;
}

async function loadMore() {
  const btn = document.getElementById("loadMoreBtn");
  const feed = document.getElementById("feed");
  const loadMoreWrap = feed.querySelector(".load-more-wrap");

  if (loadIndex >= EXTRA_POSTS.length) {
    btn.textContent = "You're all caught up! 🎉";
    btn.disabled = true;
    return;
  }

  btn.classList.add("loading");
  btn.querySelector("span").textContent = "Loading...";

  // Show skeletons
  const skels = [createSkeleton(), createSkeleton()];
  skels.forEach(s => feed.insertBefore(s, loadMoreWrap));

  // Simulate network delay
  await new Promise(r => setTimeout(r, 900));

  // Remove skeletons
  skels.forEach(s => s.remove());

  // Insert real posts
  const batch = EXTRA_POSTS.slice(loadIndex, loadIndex + BATCH_SIZE);
  batch.forEach((post, i) => {
    const el = createPost(post, i * 80);
    feed.insertBefore(el, loadMoreWrap);
  });

  loadIndex += BATCH_SIZE;

  btn.classList.remove("loading");
  btn.querySelector("span").textContent =
    loadIndex >= EXTRA_POSTS.length ? "You're all caught up! 🎉" : "Load More Posts";

  if (loadIndex >= EXTRA_POSTS.length) {
    btn.disabled = true;
  }
}

document.getElementById("loadMoreBtn").addEventListener("click", loadMore);

// ── Despamify notice update ──────────────────────────────────
// If the extension is installed, it will add a class to body
// or we can just show a nice default state.
// (The real interaction happens via content.js from the extension.)
