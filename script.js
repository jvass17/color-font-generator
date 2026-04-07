const STORAGE_KEY = "aesthetic-generator-favorites";
const THEME_KEY = "aesthetic-generator-theme";

const palettes = [
  { id: "p1", name: "Midnight Editorial", background: "#F4EFE8", surface: "#E7DDD0", text: "#171717", accentBase: "#7A3E2B" },
  { id: "p2", name: "Electric Minimal", background: "#F7F8FC", surface: "#E7EBF7", text: "#111827", accentBase: "#5B5CF0" },
  { id: "p3", name: "Soft Luxury", background: "#FFF7F2", surface: "#F2E6DE", text: "#2C1F1B", accentBase: "#C06C52" },
  { id: "p4", name: "Forest Modern", background: "#EEF2EC", surface: "#D8E1D4", text: "#102117", accentBase: "#2F7D57" },
  { id: "p5", name: "Night Neon", background: "#14161F", surface: "#1D2230", text: "#F5F7FF", accentBase: "#42E7C6" },
  { id: "p6", name: "Ink Creative", background: "#F2F0EA", surface: "#E0DBD2", text: "#121212", accentBase: "#2563EB" },
  { id: "p7", name: "Rose Studio", background: "#FCF5F7", surface: "#F1E2E8", text: "#2B1E24", accentBase: "#C7567A" },
  { id: "p8", name: "Desert Modern", background: "#F7F1E8", surface: "#E9D8C5", text: "#2E2118", accentBase: "#B56B3D" }
];

const fontPairings = [
  { id: "f1", heading: "Playfair Display", body: "Inter" },
  { id: "f2", heading: "Space Grotesk", body: "DM Sans" },
  { id: "f3", heading: "Syne", body: "Plus Jakarta Sans" },
  { id: "f4", heading: "Domine", body: "Manrope" },
  { id: "f5", heading: "Outfit", body: "Inter" },
  { id: "f6", heading: "Playfair Display", body: "Manrope" },
  { id: "f7", heading: "Space Grotesk", body: "Inter" },
  { id: "f8", heading: "Syne", body: "DM Sans" },
  { id: "f9", heading: "Domine", body: "Plus Jakarta Sans" },
  { id: "f10", heading: "Outfit", body: "Manrope" }
];

const previewThemes = [
  {
    id: "t1",
    heroTitle: "Design a brand with editorial confidence.",
    heroText: "A refined visual direction for thoughtful launches, studio brands, and premium storytelling.",
    brandTitle: "North House",
    brandText: "Elegant contrast, grounded neutrals, and warm detail for a timeless digital identity.",
    practicalTitle: "A clearer visual direction for your next page.",
    practicalText: "This preview shows heading type, body type, surface colors, text contrast, accent usage, button treatment, and card styling.",
    sampleCardTitle: "Useful, not just pretty",
    sampleCardText: "Great color direction should help you decide faster, present better, and avoid random design choices.",
    promoTitle: "A look that feels expensive before you spend a dollar on design."
  },
  {
    id: "t2",
    heroTitle: "Move fast without looking generic.",
    heroText: "Crisp typography and controlled color make this direction ideal for modern SaaS, tools, and digital products.",
    brandTitle: "Signal Studio",
    brandText: "Clear, bold, modern visuals built for sharp product messaging and cleaner interfaces.",
    practicalTitle: "Show the colors where they actually matter.",
    practicalText: "Buttons, cards, tags, contrast, and type rhythm all show up here so the direction feels practical immediately.",
    sampleCardTitle: "Clean product energy",
    sampleCardText: "This kind of system works well when you need clarity, speed, and a modern interface without blandness.",
    promoTitle: "A fast, credible visual system for launches, decks, and landing pages."
  },
  {
    id: "t3",
    heroTitle: "Build desire with softness and shape.",
    heroText: "A polished look for skincare, fashion, wellness, boutique services, and premium personal brands.",
    brandTitle: "Atelier Bloom",
    brandText: "Warm neutrals and expressive typography create a calm, elevated, high-touch brand presence.",
    practicalTitle: "See softness and contrast working together.",
    practicalText: "This example makes it easier to judge warmth, readability, and whether the accent color feels elegant or too loud.",
    sampleCardTitle: "Premium but approachable",
    sampleCardText: "The best aesthetics feel polished enough to sell while still feeling easy to trust.",
    promoTitle: "A premium look that still feels approachable and modern."
  },
  {
    id: "t4",
    heroTitle: "Rooted, calm, and quietly premium.",
    heroText: "Perfect for sustainable brands, consultants, hospitality projects, and modern service businesses.",
    brandTitle: "Everfield",
    brandText: "Natural confidence with just enough contrast to feel trustworthy, current, and memorable.",
    practicalTitle: "Color direction you can actually build on.",
    practicalText: "Use this preview to judge whether the palette feels stable, clean, readable, and suitable for real client work.",
    sampleCardTitle: "Trust first",
    sampleCardText: "When the product is serious, the visual system should make the experience feel reliable before a word is even read.",
    promoTitle: "A stable, grounded direction that still feels designed."
  },
  {
    id: "t5",
    heroTitle: "Make the product feel alive.",
    heroText: "High contrast, futuristic energy, and clean geometry for apps, startup launches, and ambitious digital brands.",
    brandTitle: "Nova Grid",
    brandText: "Cool, controlled intensity designed to grab attention without falling into chaos.",
    practicalTitle: "Sharper color relationships, clearer decisions.",
    practicalText: "This preview helps you spot whether the accent hits hard enough and whether the supporting tones still keep the UI usable.",
    sampleCardTitle: "Energy with control",
    sampleCardText: "Strong accents need structure around them or they turn into noise. This preview keeps that test honest.",
    promoTitle: "A sharper direction for products that want energy and edge."
  }
];

const directionName = document.getElementById("directionName");
const statusBadge = document.getElementById("statusBadge");
const paletteGrid = document.getElementById("paletteGrid");
const headingFontBtn = document.getElementById("headingFontBtn");
const bodyFontBtn = document.getElementById("bodyFontBtn");
const typePreviewHeading = document.getElementById("typePreviewHeading");
const typePreviewBody = document.getElementById("typePreviewBody");
const typePreviewButton = document.getElementById("typePreviewButton");

const generateBtn = document.getElementById("generateBtn");
const saveBtn = document.getElementById("saveBtn");
const copyPaletteBtn = document.getElementById("copyPaletteBtn");
const copyFontsBtn = document.getElementById("copyFontsBtn");
const themeToggleBtn = document.getElementById("themeToggleBtn");
const shortcutsToggleBtn = document.getElementById("shortcutsToggleBtn");
const shortcutsBar = document.getElementById("shortcutsBar");

const accentPicker = document.getElementById("accentPicker");
const saturationSlider = document.getElementById("saturationSlider");
const saturationValue = document.getElementById("saturationValue");

const favoritesList = document.getElementById("favoritesList");
const favoritesEmpty = document.getElementById("favoritesEmpty");
const favoritesCount = document.getElementById("favoritesCount");
const toast = document.getElementById("toast");

const previewStage = document.getElementById("previewStage");
const heroPreview = document.getElementById("heroPreview");
const practicalPreview = document.getElementById("practicalPreview");
const promoPreview = document.getElementById("promoPreview");
const previewHeroTitle = document.getElementById("previewHeroTitle");
const previewHeroText = document.getElementById("previewHeroText");
const previewPrimaryBtn = document.getElementById("previewPrimaryBtn");
const previewSecondaryBtn = document.getElementById("previewSecondaryBtn");
const brandCardTitle = document.getElementById("brandCardTitle");
const brandCardText = document.getElementById("brandCardText");
const metricPrimary = document.getElementById("metricPrimary");
const metricAccent = document.getElementById("metricAccent");
const practicalTitle = document.getElementById("practicalTitle");
const practicalText = document.getElementById("practicalText");
const miniPrimaryBtn = document.getElementById("miniPrimaryBtn");
const miniSecondaryBtn = document.getElementById("miniSecondaryBtn");
const sampleCard = document.getElementById("sampleCard");
const sampleCardTitle = document.getElementById("sampleCardTitle");
const sampleCardText = document.getElementById("sampleCardText");
const promoTitle = document.getElementById("promoTitle");
const promoLink = document.getElementById("promoLink");
const generatorPanel = document.querySelector(".generator-panel");

let currentAesthetic = null;
let comboQueue = [];

function shuffleArray(array) {
  const copy = [...array];

  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }

  return copy;
}

function hexToHsl(hex) {
  let r = 0;
  let g = 0;
  let b = 0;

  if (hex.length === 4) {
    r = `0x${hex[1]}${hex[1]}`;
    g = `0x${hex[2]}${hex[2]}`;
    b = `0x${hex[3]}${hex[3]}`;
  } else if (hex.length === 7) {
    r = `0x${hex[1]}${hex[2]}`;
    g = `0x${hex[3]}${hex[4]}`;
    b = `0x${hex[5]}${hex[6]}`;
  }

  r /= 255;
  g /= 255;
  b /= 255;

  const cmin = Math.min(r, g, b);
  const cmax = Math.max(r, g, b);
  const delta = cmax - cmin;

  let h = 0;
  let s = 0;
  let l = 0;

  if (delta === 0) h = 0;
  else if (cmax === r) h = ((g - b) / delta) % 6;
  else if (cmax === g) h = (b - r) / delta + 2;
  else h = (r - g) / delta + 4;

  h = Math.round(h * 60);
  if (h < 0) h += 360;

  l = (cmax + cmin) / 2;
  s = delta === 0 ? 0 : delta / (1 - Math.abs(2 * l - 1));
  s = +(s * 100).toFixed(1);
  l = +(l * 100).toFixed(1);

  return { h, s, l };
}

function hslToCss(h, s, l) {
  return `hsl(${h} ${s}% ${l}%)`;
}

function getFavorites() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
}

function setFavorites(favorites) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(showToast.timeoutId);
  showToast.timeoutId = setTimeout(() => {
    toast.classList.remove("show");
  }, 1800);
}

async function copyText(value, label) {
  try {
    await navigator.clipboard.writeText(value);
    showToast(`${label} copied`);
  } catch (error) {
    showToast("Copy failed");
  }
}

function createAllCombinations() {
  const combinations = [];

  palettes.forEach((palette) => {
    fontPairings.forEach((fonts) => {
      previewThemes.forEach((theme) => {
        combinations.push({
          id: `${palette.id}-${fonts.id}-${theme.id}`,
          palette,
          fonts,
          preview: theme,
          name: `${palette.name} / ${fonts.heading}`
        });
      });
    });
  });

  return combinations;
}

function refillQueue() {
  comboQueue = shuffleArray(createAllCombinations());
}

function buildAdjustedPalette(basePalette) {
  const chosenAccent = accentPicker.value;
  const sat = Number(saturationSlider.value);
  const hsl = hexToHsl(chosenAccent);

  return {
    background: basePalette.background,
    surface: basePalette.surface,
    text: basePalette.text,
    accent: hslToCss(hsl.h, sat, hsl.l)
  };
}

function renderPalette(palette) {
  paletteGrid.innerHTML = "";

  const roles = [
    { key: "background", label: "Background" },
    { key: "surface", label: "Surface" },
    { key: "text", label: "Text" },
    { key: "accent", label: "Accent" }
  ];

  roles.forEach((role) => {
    const swatch = document.createElement("button");
    swatch.className = "color-swatch";
    swatch.type = "button";
    swatch.addEventListener("click", () => copyText(palette[role.key], `${role.label} color`));

    swatch.innerHTML = `
      <span class="color-block" style="background:${palette[role.key]}"></span>
      <span class="color-meta">
        <span class="color-role">${role.label}</span>
        <span class="color-value">${palette[role.key]}</span>
      </span>
    `;

    paletteGrid.appendChild(swatch);
  });
}

function renderTypography(fonts, accentColor) {
  headingFontBtn.textContent = `Heading: ${fonts.heading}`;
  bodyFontBtn.textContent = `Body: ${fonts.body}`;

  headingFontBtn.style.fontFamily = `'${fonts.heading}', sans-serif`;
  bodyFontBtn.style.fontFamily = `'${fonts.body}', sans-serif`;
  typePreviewHeading.style.fontFamily = `'${fonts.heading}', sans-serif`;
  typePreviewBody.style.fontFamily = `'${fonts.body}', sans-serif`;

  headingFontBtn.style.borderColor = `${accentColor}33`;
  bodyFontBtn.style.borderColor = `${accentColor}33`;

  headingFontBtn.onclick = () => copyText(fonts.heading, "Heading font");
  bodyFontBtn.onclick = () => copyText(fonts.body, "Body font");
}

function renderPreview(aesthetic) {
  const palette = buildAdjustedPalette(aesthetic.palette);
  const { fonts, preview } = aesthetic;

  previewHeroTitle.textContent = preview.heroTitle;
  previewHeroText.textContent = preview.heroText;
  brandCardTitle.textContent = preview.brandTitle;
  brandCardText.textContent = preview.brandText;
  practicalTitle.textContent = preview.practicalTitle;
  practicalText.textContent = preview.practicalText;
  sampleCardTitle.textContent = preview.sampleCardTitle;
  sampleCardText.textContent = preview.sampleCardText;
  promoTitle.textContent = preview.promoTitle;

  metricPrimary.textContent = palette.text;
  metricAccent.textContent = palette.accent;

  heroPreview.style.background = `linear-gradient(135deg, ${palette.background}, ${palette.surface})`;
  heroPreview.style.color = palette.text;

  practicalPreview.style.background = palette.background;
  practicalPreview.style.color = palette.text;

  promoPreview.style.background = palette.surface;
  promoPreview.style.color = palette.text;

  previewHeroTitle.style.fontFamily = `'${fonts.heading}', sans-serif`;
  brandCardTitle.style.fontFamily = `'${fonts.heading}', sans-serif`;
  practicalTitle.style.fontFamily = `'${fonts.heading}', sans-serif`;
  sampleCardTitle.style.fontFamily = `'${fonts.heading}', sans-serif`;
  promoTitle.style.fontFamily = `'${fonts.heading}', sans-serif`;
  typePreviewHeading.style.fontFamily = `'${fonts.heading}', sans-serif`;

  previewHeroText.style.fontFamily = `'${fonts.body}', sans-serif`;
  brandCardText.style.fontFamily = `'${fonts.body}', sans-serif`;
  practicalText.style.fontFamily = `'${fonts.body}', sans-serif`;
  sampleCardText.style.fontFamily = `'${fonts.body}', sans-serif`;
  promoLink.style.fontFamily = `'${fonts.body}', sans-serif`;
  typePreviewBody.style.fontFamily = `'${fonts.body}', sans-serif`;

  const previewTag = document.querySelector(".preview-tag");
  previewTag.style.background = palette.text;
  previewTag.style.color = palette.background;

  [previewPrimaryBtn, miniPrimaryBtn, typePreviewButton].forEach((button) => {
    button.style.background = palette.accent;
    button.style.color = palette.background;
    button.style.border = `1px solid ${palette.accent}`;
  });

  [previewSecondaryBtn, miniSecondaryBtn].forEach((button) => {
    button.style.background = "transparent";
    button.style.color = palette.text;
    button.style.border = `1px solid ${palette.text}33`;
  });

  const heroCard = document.querySelector(".hero-preview-card");
  heroCard.style.background = `${palette.background}CC`;
  heroCard.style.color = palette.text;
  heroCard.style.borderColor = `${palette.text}18`;

  sampleCard.style.background = palette.surface;
  sampleCard.style.color = palette.text;
  sampleCard.style.borderColor = `${palette.text}18`;

  document.querySelectorAll(".brand-metrics div, .sample-stat").forEach((card) => {
    card.style.background = `${palette.accent}14`;
    card.style.border = `1px solid ${palette.accent}22`;
  });

  promoLink.style.color = palette.accent;
}

function applyAesthetic(aesthetic, withToast = false) {
  currentAesthetic = aesthetic;

  const adjustedPalette = buildAdjustedPalette(aesthetic.palette);

  directionName.textContent = aesthetic.name;
  renderPalette(adjustedPalette);
  renderTypography(aesthetic.fonts, adjustedPalette.accent);
  renderPreview(aesthetic);

  statusBadge.textContent = "Curated";

  if (withToast) {
    showToast(`${aesthetic.name} loaded`);
  }
}

function animateRefresh() {
  generatorPanel.classList.add("is-animating");
  previewStage.classList.add("is-animating");

  setTimeout(() => {
    generatorPanel.classList.remove("is-animating");
    previewStage.classList.remove("is-animating");
  }, 260);
}

function generateNewAesthetic() {
  if (!comboQueue.length) {
    refillQueue();
  }

  const next = comboQueue.shift();

  animateRefresh();

  setTimeout(() => {
    applyAesthetic(next);
    showToast(`New aesthetic generated • ${comboQueue.length} before reset`);
  }, 150);
}

function saveCurrentFavorite() {
  if (!currentAesthetic) return;

  const favorites = getFavorites();
  const adjustedPalette = buildAdjustedPalette(currentAesthetic.palette);

  const savedVersion = {
    ...currentAesthetic,
    savedPalette: adjustedPalette,
    savedAccent: accentPicker.value,
    savedSaturation: Number(saturationSlider.value)
  };

  const alreadySaved = favorites.some((item) => {
    return (
      item.id === savedVersion.id &&
      item.savedAccent === savedVersion.savedAccent &&
      item.savedSaturation === savedVersion.savedSaturation
    );
  });

  if (alreadySaved) {
    showToast("Already saved");
    return;
  }

  favorites.unshift(savedVersion);
  setFavorites(favorites);
  renderFavorites();
  showToast("Favorite saved");
}

function deleteFavorite(id, accent, saturation) {
  const favorites = getFavorites().filter((item) => {
    return !(item.id === id && item.savedAccent === accent && item.savedSaturation === saturation);
  });

  setFavorites(favorites);
  renderFavorites();
  showToast("Favorite removed");
}

function renderFavorites() {
  const favorites = getFavorites();
  favoritesList.innerHTML = "";
  favoritesCount.textContent = `${favorites.length} saved`;
  favoritesEmpty.style.display = favorites.length ? "none" : "block";

  favorites.forEach((item) => {
    const palette = item.savedPalette || buildAdjustedPalette(item.palette);

    const card = document.createElement("article");
    card.className = "favorite-card";

    card.innerHTML = `
      <div class="favorite-top">
        <div>
          <h3>${item.name}</h3>
          <p>${item.fonts.heading} + ${item.fonts.body}</p>
        </div>
        <div class="favorite-actions">
          <button class="icon-btn load-btn" type="button">Load</button>
          <button class="icon-btn delete-btn" type="button">Delete</button>
        </div>
      </div>

      <div class="favorite-swatches">
        <span style="background:${palette.background}"></span>
        <span style="background:${palette.surface}"></span>
        <span style="background:${palette.text}"></span>
        <span style="background:${palette.accent}"></span>
      </div>
    `;

    const loadBtn = card.querySelector(".load-btn");
    const deleteBtn = card.querySelector(".delete-btn");

    loadBtn.addEventListener("click", () => {
      accentPicker.value = item.savedAccent || item.palette.accentBase;
      saturationSlider.value = item.savedSaturation || 82;
      saturationValue.textContent = `${saturationSlider.value}%`;

      animateRefresh();
      setTimeout(() => applyAesthetic(item, true), 150);
    });

    deleteBtn.addEventListener("click", () => {
      deleteFavorite(item.id, item.savedAccent, item.savedSaturation);
    });

    favoritesList.appendChild(card);
  });
}

function copyPaletteSummary() {
  if (!currentAesthetic) return;

  const palette = buildAdjustedPalette(currentAesthetic.palette);

  const text = [
    `Background: ${palette.background}`,
    `Surface: ${palette.surface}`,
    `Text: ${palette.text}`,
    `Accent: ${palette.accent}`
  ].join("\n");

  copyText(text, "Palette");
}

function copyFontSummary() {
  if (!currentAesthetic) return;

  const text = [
    `Heading: ${currentAesthetic.fonts.heading}`,
    `Body: ${currentAesthetic.fonts.body}`
  ].join("\n");

  copyText(text, "Fonts");
}

function setTheme(theme) {
  document.body.setAttribute("data-theme", theme);
  localStorage.setItem(THEME_KEY, theme);
  themeToggleBtn.textContent = theme === "dark" ? "Light Mode" : "Dark Mode";
}

function toggleTheme() {
  const currentTheme = document.body.getAttribute("data-theme");
  setTheme(currentTheme === "dark" ? "light" : "dark");
}

function handleKeyboardShortcuts(event) {
  const tag = document.activeElement.tagName.toLowerCase();
  if (tag === "input" || tag === "textarea") return;

  const key = event.key.toLowerCase();

  if (key === "g") generateNewAesthetic();
  if (key === "s") saveCurrentFavorite();
  if (key === "c") copyPaletteSummary();
  if (key === "f") copyFontSummary();
  if (key === "t") toggleTheme();
}

function initTheme() {
  const savedTheme = localStorage.getItem(THEME_KEY) || "dark";
  setTheme(savedTheme);
}

function initControls() {
  saturationValue.textContent = `${saturationSlider.value}%`;

  accentPicker.addEventListener("input", () => {
    if (currentAesthetic) applyAesthetic(currentAesthetic);
  });

  saturationSlider.addEventListener("input", () => {
    saturationValue.textContent = `${saturationSlider.value}%`;
    if (currentAesthetic) applyAesthetic(currentAesthetic);
  });
}

function initButtons() {
  generateBtn.addEventListener("click", generateNewAesthetic);
  saveBtn.addEventListener("click", saveCurrentFavorite);
  copyPaletteBtn.addEventListener("click", copyPaletteSummary);
  copyFontsBtn.addEventListener("click", copyFontSummary);
  themeToggleBtn.addEventListener("click", toggleTheme);

  shortcutsToggleBtn.addEventListener("click", () => {
    shortcutsBar.classList.toggle("open");
  });
}

function init() {
  refillQueue();
  initTheme();
  initControls();
  initButtons();
  renderFavorites();

  const first = comboQueue.shift();

  accentPicker.value = first.palette.accentBase;
  saturationSlider.value = 82;
  saturationValue.textContent = "82%";

  applyAesthetic(first);
}

document.addEventListener("keydown", handleKeyboardShortcuts);
document.addEventListener("DOMContentLoaded", init);