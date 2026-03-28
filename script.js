const PRESETS = {
  ingredientGroups: [
    {
      label: "蛋白类",
      emoji: "🍖",
      icon: "./assets/icons/ingredients/protein-beef.svg",
      subgroups: [
        {
          label: "肉禽蛋",
          emoji: "🥩",
          icon: "./assets/icons/ingredients/protein-egg-chicken.svg",
          items: [
            { label: "鸡蛋", emoji: "🥚", icon: "./assets/icons/ingredients/protein-egg-chicken.svg" },
            { label: "鹌鹑蛋", emoji: "🥚", icon: "./assets/icons/ingredients/protein-egg-quail.svg" },
            { label: "鸡胸肉", emoji: "🍗", icon: "./assets/icons/ingredients/protein-chicken-breast.svg" },
            { label: "鸡腿肉", emoji: "🍖", icon: "./assets/icons/ingredients/protein-chicken-drumstick.svg" },
            { label: "鸡翅", emoji: "🍗", icon: "./assets/icons/ingredients/protein-chicken-wing.svg" },
            { label: "猪肉", emoji: "🥩", icon: "./assets/icons/ingredients/protein-pork-slice.svg" },
            { label: "五花肉", emoji: "🥓", icon: "./assets/icons/ingredients/protein-pork-belly.svg" },
            { label: "里脊肉", emoji: "🥩", icon: "./assets/icons/ingredients/protein-tenderloin.svg" },
            { label: "排骨", emoji: "🍖", icon: "./assets/icons/ingredients/protein-ribs.svg" },
            { label: "牛肉", emoji: "🐄", icon: "./assets/icons/ingredients/protein-beef.svg" },
            { label: "肉末", emoji: "🥩", icon: "./assets/icons/ingredients/protein-mince.svg" },
            { label: "午餐肉", emoji: "🥫", icon: "./assets/icons/ingredients/protein-luncheon-meat.svg" },
            { label: "腊肠", emoji: "🌭", icon: "./assets/icons/ingredients/protein-sausage.svg" },
          ],
        },
        {
          label: "水产海鲜",
          emoji: "🦐",
          icon: "./assets/icons/ingredients/seafood-shrimp.svg",
          items: [
            { label: "虾仁", emoji: "🦐", icon: "./assets/icons/ingredients/seafood-shrimp.svg" },
            { label: "鱼片", emoji: "🐟", icon: "./assets/icons/ingredients/seafood-fish-fillet.svg" },
            { label: "三文鱼", emoji: "🍣", icon: "./assets/icons/ingredients/seafood-salmon.svg" },
            { label: "鳕鱼", emoji: "🐟", icon: "./assets/icons/ingredients/seafood-cod.svg" },
            { label: "带鱼", emoji: "🐠", icon: "./assets/icons/ingredients/seafood-hairtail.svg" },
            { label: "蛤蜊", emoji: "🦪", icon: "./assets/icons/ingredients/seafood-clam.svg" },
            { label: "鱿鱼", emoji: "🦑", icon: "./assets/icons/ingredients/seafood-squid.svg" },
            { label: "扇贝", emoji: "🦪", icon: "./assets/icons/ingredients/seafood-scallop.svg" },
          ],
        },
      ],
    },
    {
      label: "鲜材类",
      emoji: "🥬",
      icon: "./assets/icons/ingredients/veg-broccoli.svg",
      subgroups: [
        {
          label: "蔬菜",
          emoji: "🥕",
          icon: "./assets/icons/ingredients/veg-carrot.svg",
          items: [
            { label: "番茄", emoji: "🍅", icon: "./assets/icons/ingredients/veg-tomato.svg" },
            { label: "土豆", emoji: "🥔", icon: "./assets/icons/ingredients/veg-potato.svg" },
            { label: "洋葱", emoji: "🧅", icon: "./assets/icons/ingredients/veg-onion.svg" },
            { label: "胡萝卜", emoji: "🥕", icon: "./assets/icons/ingredients/veg-carrot.svg" },
            { label: "青椒", emoji: "🫑", icon: "./assets/icons/ingredients/veg-bell-pepper.svg" },
            { label: "黄瓜", emoji: "🥒", icon: "./assets/icons/ingredients/veg-cucumber.svg" },
            { label: "生菜", emoji: "🥬", icon: "./assets/icons/ingredients/veg-lettuce.svg" },
            { label: "小白菜", emoji: "🥬", icon: "./assets/icons/ingredients/veg-bok-choy.svg" },
            { label: "娃娃菜", emoji: "🥬", icon: "./assets/icons/ingredients/veg-baby-cabbage.svg" },
            { label: "西兰花", emoji: "🥦", icon: "./assets/icons/ingredients/veg-broccoli.svg" },
            { label: "菠菜", emoji: "🥬", icon: "./assets/icons/ingredients/veg-spinach.svg" },
            { label: "白菜", emoji: "🥬", icon: "./assets/icons/ingredients/veg-napa-cabbage.svg" },
            { label: "包菜", emoji: "🥬", icon: "./assets/icons/ingredients/veg-cabbage.svg" },
            { label: "芹菜", emoji: "🌿", icon: "./assets/icons/ingredients/veg-celery.svg" },
            { label: "豆芽", emoji: "🌱", icon: "./assets/icons/ingredients/veg-bean-sprout.svg" },
            { label: "芦笋", emoji: "🌿", icon: "./assets/icons/ingredients/veg-asparagus.svg" },
            { label: "茄子", emoji: "🍆", icon: "./assets/icons/ingredients/veg-eggplant.svg" },
            { label: "西葫芦", emoji: "🥒", icon: "./assets/icons/ingredients/veg-zucchini.svg" },
            { label: "菜花", emoji: "🥦", icon: "./assets/icons/ingredients/veg-cauliflower.svg" },
            { label: "玉米", emoji: "🌽", icon: "./assets/icons/ingredients/veg-corn.svg" },
            { label: "南瓜", emoji: "🎃", icon: "./assets/icons/ingredients/veg-pumpkin.svg" },
            { label: "莲藕", emoji: "🪷", icon: "./assets/icons/ingredients/veg-lotus-root.svg" },
          ],
        },
        {
          label: "豆制品菌菇",
          emoji: "🍄",
          icon: "./assets/icons/ingredients/mushroom-shiitake.svg",
          items: [
            { label: "豆腐", emoji: "🫘", icon: "./assets/icons/ingredients/tofu-soft.svg" },
            { label: "嫩豆腐", emoji: "🫘", icon: "./assets/icons/ingredients/tofu-silken.svg" },
            { label: "老豆腐", emoji: "🫘", icon: "./assets/icons/ingredients/tofu-firm.svg" },
            { label: "豆干", emoji: "🫘", icon: "./assets/icons/ingredients/tofu-dried.svg" },
            { label: "腐竹", emoji: "🫘", icon: "./assets/icons/ingredients/tofu-stick.svg" },
            { label: "豆皮", emoji: "🫘", icon: "./assets/icons/ingredients/tofu-sheet.svg" },
            { label: "香菇", emoji: "🍄", icon: "./assets/icons/ingredients/mushroom-shiitake.svg" },
            { label: "杏鲍菇", emoji: "🍄", icon: "./assets/icons/ingredients/mushroom-king-oyster.svg" },
            { label: "金针菇", emoji: "🍄", icon: "./assets/icons/ingredients/mushroom-enoki.svg" },
            { label: "白玉菇", emoji: "🍄", icon: "./assets/icons/ingredients/mushroom-white-beech.svg" },
            { label: "平菇", emoji: "🍄", icon: "./assets/icons/ingredients/mushroom-oyster.svg" },
            { label: "木耳", emoji: "🍄", icon: "./assets/icons/ingredients/mushroom-wood-ear.svg" },
          ],
        },
      ],
    },
    {
      label: "碳水类",
      emoji: "🍚",
      icon: "./assets/icons/ingredients/carb-rice.svg",
      subgroups: [
        {
          label: "米饭面条类",
          emoji: "🍚",
          icon: "./assets/icons/ingredients/carb-rice.svg",
          items: [
            { label: "米饭", emoji: "🍚", icon: "./assets/icons/ingredients/carb-rice.svg" },
            { label: "面条", emoji: "🍜", icon: "./assets/icons/ingredients/carb-noodles.svg" },
            { label: "挂面", emoji: "🍜", icon: "./assets/icons/ingredients/carb-dried-noodles.svg" },
            { label: "意面", emoji: "🍝", icon: "./assets/icons/ingredients/carb-pasta.svg" },
          ],
        },
        {
          label: "粉面类",
          emoji: "🍜",
          icon: "./assets/icons/ingredients/carb-noodles.svg",
          items: [
            { label: "米粉", emoji: "🍜", icon: "./assets/icons/ingredients/carb-rice-noodles.svg" },
            { label: "河粉", emoji: "🍜", icon: "./assets/icons/ingredients/carb-flat-rice-noodles.svg" },
            { label: "年糕", emoji: "🍡", icon: "./assets/icons/ingredients/carb-rice-cake.svg" },
          ],
        },
        {
          label: "面点类",
          emoji: "🥟",
          icon: "./assets/icons/ingredients/carb-dumpling-wrapper.svg",
          items: [
            { label: "饺子皮", emoji: "🥟", icon: "./assets/icons/ingredients/carb-dumpling-wrapper.svg" },
            { label: "吐司", emoji: "🍞", icon: "./assets/icons/ingredients/carb-toast.svg" },
            { label: "馒头", emoji: "🥯", icon: "./assets/icons/ingredients/carb-mantou.svg" },
            { label: "燕麦", emoji: "🌾", icon: "./assets/icons/ingredients/carb-oats.svg" },
          ],
        },
      ],
    },
  ],
  tools: [
    { label: "炒锅", emoji: "🍳", icon: "./assets/icons/tools/tool-wok.svg" },
    { label: "汤锅", emoji: "🍲", icon: "./assets/icons/tools/tool-soup-pot.svg" },
    { label: "平底锅", emoji: "🥘", icon: "./assets/icons/tools/tool-skillet.svg" },
    { label: "电饭煲", emoji: "🍚", icon: "./assets/icons/tools/tool-rice-cooker.svg" },
    { label: "烤箱", emoji: "🔥", icon: "./assets/icons/tools/tool-oven.svg" },
    { label: "空气炸锅", emoji: "🌬️", icon: "./assets/icons/tools/tool-air-fryer.svg" },
    { label: "微波炉", emoji: "📡", icon: "./assets/icons/tools/tool-microwave.svg" },
    { label: "蒸锅", emoji: "♨️", icon: "./assets/icons/tools/tool-steamer.svg" },
    { label: "刀", emoji: "🔪", icon: "./assets/icons/tools/tool-knife.svg" },
    { label: "砧板", emoji: "🪵", icon: "./assets/icons/tools/tool-cutting-board.svg" },
    { label: "漏勺", emoji: "🥄", icon: "./assets/icons/tools/tool-slotted-spoon.svg" },
    { label: "打蛋器", emoji: "🥣", icon: "./assets/icons/tools/tool-whisk.svg" },
    { label: "搅拌机", emoji: "🌀", icon: "./assets/icons/tools/tool-blender.svg" },
  ],
};

const FLAT_INGREDIENTS = PRESETS.ingredientGroups.flatMap((group) =>
  group.subgroups.flatMap((subgroup) => subgroup.items)
);
const INGREDIENT_ORDER = FLAT_INGREDIENTS.map((item) => item.label);
const KNOWN_INGREDIENTS = new Set(INGREDIENT_ORDER);
const INGREDIENT_TEXT_ALIASES = {
  五花肉: ["红烧肉"],
  猪肉: ["肉片", "肉丝", "瘦肉"],
  午餐肉: ["火腿", "火腿肠"],
  番茄: ["西红柿"],
  蛤蜊: ["花蛤", "花甲"],
  香菇: ["口蘑"],
};
const INGREDIENT_TEXT_MATCHERS = Array.from(
  new Map(
    INGREDIENT_ORDER.flatMap((label) => [
      [label, label],
      ...(Array.isArray(INGREDIENT_TEXT_ALIASES[label])
        ? INGREDIENT_TEXT_ALIASES[label].map((alias) => [alias, label])
        : []),
    ])
  ).entries()
)
  .sort((a, b) => b[0].length - a[0].length)
  .map(([token, label]) => ({ token, label }));
const INGREDIENT_ORDER_INDEX = Object.fromEntries(
  INGREDIENT_ORDER.map((label, index) => [label, index])
);
const INGREDIENT_GROUP_META = Object.fromEntries(
  PRESETS.ingredientGroups.flatMap((group) =>
    group.subgroups.flatMap((subgroup) =>
      subgroup.items.map((item) => [
        item.label,
        {
          groupLabel: group.label,
          groupEmoji: group.emoji,
          subgroupLabel: subgroup.label,
          subgroupEmoji: subgroup.emoji,
        },
      ])
    )
  )
);

const EMOJI_BY_LABEL = {
  ingredients: Object.fromEntries(FLAT_INGREDIENTS.map((item) => [item.label, item.emoji])),
  tools: Object.fromEntries(PRESETS.tools.map((item) => [item.label, item.emoji])),
};
const VISUAL_BY_LABEL = {
  ingredients: Object.fromEntries(FLAT_INGREDIENTS.map((item) => [item.label, { emoji: item.emoji, icon: item.icon || "" }])),
  tools: Object.fromEntries(PRESETS.tools.map((item) => [item.label, { emoji: item.emoji, icon: item.icon || "" }])),
};

const state = {
  ingredients: [],
  tools: [],
  suggestedIngredients: [],
  isLoading: false,
  xhsItems: [],
  resultGroups: {
    strict: [],
    related: [],
  },
  xhsNotice: "",
  resultFilterIngredient: "__ALL__",
};

const ALL_RESULT_FILTER = "__ALL__";

let storeCache = null;
let suggestionRefreshToken = 0;
let wallpaperResizeTimer = null;
const pendingIngredientSelectionPromises = new Set();

function trackPendingIngredientSelection(promise) {
  let trackedPromise;
  trackedPromise = Promise.resolve(promise).finally(() => {
    pendingIngredientSelectionPromises.delete(trackedPromise);
  });
  pendingIngredientSelectionPromises.add(trackedPromise);
  return trackedPromise;
}

async function waitForPendingIngredientSelections() {
  if (pendingIngredientSelectionPromises.size === 0) return;
  await Promise.allSettled([...pendingIngredientSelectionPromises]);
}

function ensureIngredientWallpaper() {
  if (typeof document === "undefined" || !document.body) return null;

  const existing = document.querySelector("#ingredient-wallpaper");
  if (existing) return existing;

  const wallpaper = document.createElement("div");
  wallpaper.id = "ingredient-wallpaper";
  wallpaper.className = "ingredient-wallpaper";
  wallpaper.setAttribute("aria-hidden", "true");
  document.body.prepend(wallpaper);
  return wallpaper;
}

const ui = {
  container: document.querySelector(".container"),
  panelGrid: document.querySelector(".panel-grid"),
  resultPanel: document.querySelector(".result-panel"),
  ingredientOptions: document.querySelector("#ingredient-options"),
  ingredientTags: document.querySelector("#ingredient-tags"),
  ingredientCount: document.querySelector("#ingredient-count"),
  ingredientClear: document.querySelector("#ingredient-clear"),
  ingredientSuggestStatus: document.querySelector("#ingredient-suggest-status"),
  toolOptions: document.querySelector("#tool-options"),
  toolTags: document.querySelector("#tool-tags"),
  toolCount: document.querySelector("#tool-count"),
  toolClear: document.querySelector("#tool-clear"),
  generateBtn: document.querySelector("#generate-btn"),
  searchStatus: document.querySelector("#search-status"),
  resultFilterBar: document.querySelector("#result-filter-bar"),
  xhsCollectionResults: document.querySelector("#xhs-collection-results"),
  ingredientWallpaper: ensureIngredientWallpaper(),
};

let desktopPanelSyncTimer = null;

function syncDesktopPanelHeight(force = false) {
  if (typeof window === "undefined" || !ui.panelGrid || !ui.resultPanel) return;
  const isDesktopWide = window.matchMedia ? window.matchMedia("(min-width: 1520px)").matches : window.innerWidth >= 1520;
  if (!isDesktopWide) {
    ui.resultPanel.style.removeProperty("--desktop-panel-height");
    return;
  }

  const panelRect = ui.panelGrid.getBoundingClientRect();
  const nextHeight = `${Math.max(420, Math.round(panelRect.height))}px`;
  const current = ui.resultPanel.style.getPropertyValue("--desktop-panel-height");
  if (!force && current === nextHeight) return;
  ui.resultPanel.style.setProperty("--desktop-panel-height", nextHeight);
}

function scheduleDesktopPanelHeightSync() {
  if (typeof window === "undefined") return;
  if (desktopPanelSyncTimer) window.clearTimeout(desktopPanelSyncTimer);
  desktopPanelSyncTimer = window.setTimeout(() => {
    syncDesktopPanelHeight();
    desktopPanelSyncTimer = null;
  }, 50);
}

function isSelected(type, label) {
  return state[type].includes(label);
}

function setStatus(text) {
  if (ui.searchStatus) ui.searchStatus.textContent = text;
}

function setIngredientSuggestStatus(text) {
  if (ui.ingredientSuggestStatus) ui.ingredientSuggestStatus.textContent = text;
}

function getIngredientWallpaperVisuals() {
  return sortIngredientsForMatch(state.ingredients)
    .map((label) => ({
      label,
      ...(VISUAL_BY_LABEL.ingredients[label] || {
        emoji: EMOJI_BY_LABEL.ingredients[label] || "🍽️",
        icon: "",
      }),
    }))
    .filter((visual) => visual.icon || visual.emoji);
}

function createItemVisual(visual, className, fallbackEmoji = "✅", options = {}) {
  const { loading = "lazy" } = options;
  if (visual && visual.icon) {
    const img = document.createElement("img");
    img.className = `${className} ${className}--image`;
    img.src = visual.icon;
    img.alt = "";
    img.decoding = "async";
    img.loading = loading;
    img.draggable = false;
    img.setAttribute("aria-hidden", "true");
    return img;
  }

  const emoji = document.createElement("span");
  emoji.className = `${className} ${className}--emoji`;
  emoji.textContent = (visual && visual.emoji) || fallbackEmoji;
  emoji.setAttribute("aria-hidden", "true");
  return emoji;
}

function appendLabeledVisual(container, visual, className, text, fallbackEmoji = "✅") {
  container.appendChild(createItemVisual(visual, `${className}-symbol`, fallbackEmoji));
  const textNode = document.createElement("span");
  textNode.className = `${className}-text`;
  textNode.textContent = text;
  container.appendChild(textNode);
}

function updateIngredientWallpaper(force = false) {
  const wallpaper = ui.ingredientWallpaper;
  if (!wallpaper || typeof window === "undefined" || !document.body) return;

  const visuals = getIngredientWallpaperVisuals();
  if (visuals.length === 0) {
    wallpaper.replaceChildren();
    wallpaper.dataset.signature = "";
    wallpaper.style.removeProperty("--ingredient-wallpaper-columns");
    document.body.classList.remove("has-ingredient-wallpaper");
    return;
  }

  const viewportWidth = Math.max(window.innerWidth || 0, document.documentElement.clientWidth || 0);
  const viewportHeight = Math.max(window.innerHeight || 0, document.documentElement.clientHeight || 0);
  const compactLayout = viewportWidth < 760;
  const cellSize = compactLayout ? 58 : 84;
  const minCols = compactLayout ? 5 : 8;
  const minRows = compactLayout ? 9 : 7;
  const cols = Math.max(minCols, Math.ceil(viewportWidth / cellSize));
  const rows = Math.max(minRows, Math.ceil(viewportHeight / cellSize) + 1);
  const signature = `${visuals.map((visual) => `${visual.label}:${visual.icon || visual.emoji}`).join("|")}::${cols}x${rows}`;

  if (!force && wallpaper.dataset.signature === signature) {
    document.body.classList.add("has-ingredient-wallpaper");
    return;
  }

  wallpaper.dataset.signature = signature;
  wallpaper.style.setProperty("--ingredient-wallpaper-columns", String(cols));

  const fragment = document.createDocumentFragment();
  const total = cols * rows;

  for (let index = 0; index < total; index += 1) {
    const item = document.createElement("span");
    item.className = "ingredient-wallpaper__item";
    item.appendChild(
      createItemVisual(visuals[index % visuals.length], "ingredient-wallpaper__symbol", "🍽️", {
        loading: "eager",
      })
    );

    const drift = ((index % 4) - 1.5) * (compactLayout ? 4 : 6);
    const rotate = ((index % 6) - 2.5) * 3;
    const scale = 0.88 + (index % 5) * 0.06;
    const floatX = ((index % 5) - 2) * (compactLayout ? 3 : 5);
    const floatY = (compactLayout ? 6 : 8) + (index % 4) * (compactLayout ? 1.4 : 1.9);
    const duration = 11.5 + (index % 7) * 1.1;
    item.style.setProperty("--wallpaper-shift", `${drift}px`);
    item.style.setProperty("--wallpaper-rotate", `${rotate}deg`);
    item.style.setProperty("--wallpaper-scale", scale.toFixed(2));
    item.style.setProperty("--wallpaper-float-x", `${floatX}px`);
    item.style.setProperty("--wallpaper-float-y", `${floatY}px`);
    item.style.setProperty("--wallpaper-duration", `${duration.toFixed(2)}s`);
    item.style.animationDelay = `-${(index % 12) * 0.7}s`;

    fragment.appendChild(item);
  }

  wallpaper.replaceChildren(fragment);
  document.body.classList.add("has-ingredient-wallpaper");
}

function scheduleIngredientWallpaperRefresh() {
  if (typeof window === "undefined") return;
  if (wallpaperResizeTimer) window.clearTimeout(wallpaperResizeTimer);
  wallpaperResizeTimer = window.setTimeout(() => {
    updateIngredientWallpaper(true);
    wallpaperResizeTimer = null;
  }, 120);
}

if (typeof window !== "undefined") {
  window.addEventListener("resize", scheduleIngredientWallpaperRefresh);
  window.addEventListener("resize", scheduleDesktopPanelHeightSync);
}

function animateIngredientEmojiDrop(sourceButton, fallbackEmoji = "🍽️") {
  return new Promise((resolve) => {
    if (!sourceButton || !ui.ingredientTags) {
      resolve();
      return;
    }
    if (typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      resolve();
      return;
    }

    const sourceRect = sourceButton.getBoundingClientRect();
    const sourceSymbol = sourceButton.querySelector(".option-symbol");
    const sourceSymbolRect = sourceSymbol ? sourceSymbol.getBoundingClientRect() : sourceRect;
    const targetRect = ui.ingredientTags.getBoundingClientRect();
    if (!sourceSymbolRect.width || !targetRect.width) {
      resolve();
      return;
    }

    const flyer = document.createElement("span");
    flyer.className = "emoji-flyer";
    if (sourceSymbol) {
      const visualClone = sourceSymbol.cloneNode(true);
      if (visualClone instanceof HTMLElement) {
        visualClone.removeAttribute("id");
      }
      if (visualClone instanceof HTMLImageElement) {
        visualClone.removeAttribute("loading");
        visualClone.removeAttribute("decoding");
        visualClone.draggable = false;
        visualClone.setAttribute("aria-hidden", "true");
      }
      flyer.appendChild(visualClone);
    } else {
      flyer.textContent = fallbackEmoji;
    }

    const startX = sourceSymbolRect.left + sourceSymbolRect.width * 0.5;
    const startY = sourceSymbolRect.top + sourceSymbolRect.height * 0.5;
    const endX = targetRect.left + Math.min(30, targetRect.width * 0.25);
    const endY = targetRect.top + Math.min(30, Math.max(14, targetRect.height * 0.45));

    flyer.style.left = `${startX}px`;
    flyer.style.top = `${startY}px`;
    document.body.appendChild(flyer);

    const deltaX = endX - startX;
    const deltaY = endY - startY;
    const totalDuration = 760;
    const hopDuration = 190;
    const jumpHeight = Math.min(66, Math.max(30, Math.abs(deltaY) * 0.3 + 20));
    const hopDeltaX = deltaX * 0.18;
    const startTime = performance.now();

    const easeOutCubic = (t) => 1 - (1 - t) ** 3;

    const frame = (now) => {
      const elapsed = now - startTime;
      const clamped = Math.min(elapsed, totalDuration);
      let x = 0;
      let y = 0;
      let scale = 1;
      let rotate = 0;
      let opacity = 1;

      if (clamped <= hopDuration) {
        const u = clamped / hopDuration;
        const rise = easeOutCubic(u);
        x = hopDeltaX * rise;
        y = -jumpHeight * rise;
        scale = 1 + 0.16 * (1 - u * 0.45);
        rotate = -12 + 12 * u;
      } else {
        const fallDuration = totalDuration - hopDuration;
        const u = Math.min(1, (clamped - hopDuration) / fallDuration);
        x = hopDeltaX + (deltaX - hopDeltaX) * u;
        y = -jumpHeight + (deltaY + jumpHeight) * (u ** 2);
        scale = 1.06 - 0.2 * u;
        rotate = 12 * (u - 0.15);
        if (u > 0.82) {
          opacity = 1 - (u - 0.82) / 0.18;
        }
      }

      flyer.style.transform = `translate(${x}px, ${y}px) scale(${scale}) rotate(${rotate}deg)`;
      flyer.style.opacity = String(Math.max(0.08, Math.min(1, opacity)));

      if (clamped >= totalDuration) {
        flyer.remove();
        resolve();
        return;
      }
      requestAnimationFrame(frame);
    };

    requestAnimationFrame(frame);
  });
}

function createChip(text) {
  const chip = document.createElement("span");
  chip.className = "chip";
  chip.textContent = text;
  return chip;
}

function createIngredientIconChip(labelText) {
  const chip = document.createElement("span");
  chip.className = "result-ingredient-pill";
  const safeLabel = String(labelText || "").trim() || "未标注";
  const visual =
    (VISUAL_BY_LABEL.ingredients && VISUAL_BY_LABEL.ingredients[safeLabel]) ||
    {
      emoji: (EMOJI_BY_LABEL.ingredients && EMOJI_BY_LABEL.ingredients[safeLabel]) || "🍽️",
      icon: "",
    };
  const label = document.createElement("span");
  label.className = "option-label";
  label.appendChild(createItemVisual(visual, "option-symbol", "🍽️", { loading: "lazy" }));

  const text = document.createElement("span");
  text.className = "option-label-text";
  text.textContent = safeLabel;
  label.appendChild(text);
  chip.appendChild(label);

  chip.setAttribute("aria-label", `食材：${safeLabel}`);
  chip.title = safeLabel;
  return chip;
}

function updateGenerateButtonState() {
  if (!ui.generateBtn) return;
  ui.generateBtn.disabled = state.ingredients.length === 0 || state.isLoading;
}

function createOptionButton(type, item) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "option-btn";
  const selected = isSelected(type, item.label);
  button.setAttribute("aria-pressed", String(selected));
  button.setAttribute("aria-label", item.label);
  if (selected) button.classList.add("active");
  const suggested =
    type === "ingredients" && !selected && Array.isArray(state.suggestedIngredients)
      ? state.suggestedIngredients.includes(item.label)
      : false;
  if (suggested) button.classList.add("suggested");

  const text = document.createElement("span");
  text.className = "option-label";
  text.appendChild(createItemVisual(item, "option-symbol"));

  const labelText = document.createElement("span");
  labelText.className = "option-label-text";
  labelText.textContent = item.label;
  text.appendChild(labelText);
  button.appendChild(text);

  button.addEventListener("click", () => {
    const list = state[type];
    const index = list.indexOf(item.label);
    const afterSelectionChanged = () => {
      render(type);
      if (type === "ingredients") {
        refreshIngredientSuggestions();
      }
      if (!state.isLoading && state.xhsItems.length > 0) {
        setStatus("食材有变化啦，再点一次按钮我就重新帮你匹配。");
      }
    };

    if (index >= 0) {
      list.splice(index, 1);
      afterSelectionChanged();
      return;
    }

    if (type === "ingredients") {
      if (button.dataset.launching === "1") return;
      button.dataset.launching = "1";
      button.classList.add("is-launching");
      trackPendingIngredientSelection(
        animateIngredientEmojiDrop(button, item.emoji)
          .catch(() => {})
          .finally(() => {
            button.dataset.launching = "0";
            button.classList.remove("is-launching");
            if (!list.includes(item.label)) {
              list.push(item.label);
            }
            afterSelectionChanged();
          })
      );
      return;
    }

    list.push(item.label);
    afterSelectionChanged();
  });

  return button;
}

function createSelectedTag(type, labelText) {
  const tag = document.createElement("div");
  tag.className = "tag";

  const label = document.createElement("span");
  label.className = "tag-label";
  const visual = VISUAL_BY_LABEL[type][labelText] || { emoji: "✅", icon: "" };
  label.appendChild(createItemVisual(visual, "tag-symbol"));

  const tagText = document.createElement("span");
  tagText.textContent = labelText;
  label.appendChild(tagText);

  const removeButton = document.createElement("button");
  removeButton.type = "button";
  removeButton.className = "remove";
  removeButton.textContent = "";
  removeButton.setAttribute("aria-label", `取消选择 ${labelText}`);
  removeButton.addEventListener("click", () => {
    state[type] = state[type].filter((item) => item !== labelText);
    render(type);
    if (type === "ingredients") {
      refreshIngredientSuggestions();
    }
  });

  tag.append(label, removeButton);
  return tag;
}

function renderIngredientOptions(container) {
  const grid = document.createElement("div");
  grid.className = "ingredient-group-grid";

  PRESETS.ingredientGroups.forEach((group) => {
    const groupBlock = document.createElement("section");
    groupBlock.className = "ingredient-group";

    const groupHead = document.createElement("div");
    groupHead.className = "group-head";

    const groupTitle = document.createElement("h3");
    groupTitle.className = "group-title";
    appendLabeledVisual(groupTitle, group, "group-title", group.label, group.emoji);
    groupHead.appendChild(groupTitle);

    const groupItems = group.subgroups.flatMap((subgroup) => subgroup.items);
    const groupSelectedCount = groupItems.filter((item) => isSelected("ingredients", item.label)).length;
    const groupCount = document.createElement("span");
    groupCount.className = "group-count";
    groupCount.textContent = `${groupSelectedCount}/${groupItems.length}`;
    groupHead.appendChild(groupCount);

    groupBlock.appendChild(groupHead);

    group.subgroups.forEach((subgroup) => {
      const subBlock = document.createElement("section");
      subBlock.className = "ingredient-subgroup";

      const subHead = document.createElement("div");
      subHead.className = "subgroup-head";

      const subTitle = document.createElement("h4");
      subTitle.className = "subgroup-title";
      appendLabeledVisual(subTitle, subgroup, "subgroup-title", subgroup.label, subgroup.emoji);
      subHead.appendChild(subTitle);

      const subSelectedCount = subgroup.items.filter((item) => isSelected("ingredients", item.label)).length;
      const subCount = document.createElement("span");
      subCount.className = "subgroup-count";
      subCount.textContent = `${subSelectedCount}/${subgroup.items.length}`;
      subHead.appendChild(subCount);

      const options = document.createElement("div");
      options.className = "option-wrap subgroup-options";
      subgroup.items.forEach((item) => {
        options.appendChild(createOptionButton("ingredients", item));
      });

      subBlock.append(subHead, options);
      groupBlock.appendChild(subBlock);
    });

    grid.appendChild(groupBlock);
  });

  container.innerHTML = "";
  container.appendChild(grid);
}

function renderOptions(type, container) {
  container.innerHTML = "";
  if (type === "ingredients") {
    renderIngredientOptions(container);
    return;
  }

  PRESETS.tools.forEach((item) => {
    container.appendChild(createOptionButton(type, item));
  });
}

function renderSelected(type, container) {
  container.innerHTML = "";
  if (state[type].length === 0) {
    container.classList.remove("tag-wrap-grouped");
    const empty = document.createElement("p");
    empty.className = "empty";
    empty.textContent = `还没有选择${type === "ingredients" ? "食材" : "厨具"}`;
    container.appendChild(empty);
    return;
  }

  if (type === "ingredients") {
    container.classList.add("tag-wrap-grouped");
    const list = [...state.ingredients].sort(
      (a, b) => (INGREDIENT_ORDER_INDEX[a] ?? 9999) - (INGREDIENT_ORDER_INDEX[b] ?? 9999)
    );

    PRESETS.ingredientGroups.forEach((group) => {
      const groupItems = list.filter(
        (label) => INGREDIENT_GROUP_META[label] && INGREDIENT_GROUP_META[label].groupLabel === group.label
      );
      if (groupItems.length === 0) return;

      const block = document.createElement("section");
      block.className = "selected-group";

      const head = document.createElement("div");
      head.className = "selected-group-head";

      const title = document.createElement("p");
      title.className = "selected-group-title";
      appendLabeledVisual(title, group, "selected-group-title", group.label, group.emoji);
      head.appendChild(title);

      const count = document.createElement("span");
      count.className = "selected-group-count";
      count.textContent = `${groupItems.length}`;
      head.appendChild(count);

      const tags = document.createElement("div");
      tags.className = "selected-group-tags";
      groupItems.forEach((labelText) => {
        tags.appendChild(createSelectedTag("ingredients", labelText));
      });

      block.append(head, tags);
      container.appendChild(block);
    });

    const unknown = list.filter((label) => !INGREDIENT_GROUP_META[label]);
    if (unknown.length > 0) {
      const block = document.createElement("section");
      block.className = "selected-group";

      const head = document.createElement("div");
      head.className = "selected-group-head";

      const title = document.createElement("p");
      title.className = "selected-group-title";
      title.textContent = "📦 其他";
      head.appendChild(title);

      const count = document.createElement("span");
      count.className = "selected-group-count";
      count.textContent = `${unknown.length}`;
      head.appendChild(count);

      const tags = document.createElement("div");
      tags.className = "selected-group-tags";
      unknown.forEach((labelText) => {
        tags.appendChild(createSelectedTag("ingredients", labelText));
      });

      block.append(head, tags);
      container.appendChild(block);
    }

    return;
  }

  container.classList.remove("tag-wrap-grouped");
  const list = state[type];

  list.forEach((labelText) => {
    container.appendChild(createSelectedTag(type, labelText));
  });
}

function render(type) {
  const optionsEl = type === "ingredients" ? ui.ingredientOptions : ui.toolOptions;
  const tagsEl = type === "ingredients" ? ui.ingredientTags : ui.toolTags;
  const countEl = type === "ingredients" ? ui.ingredientCount : ui.toolCount;
  const clearEl = type === "ingredients" ? ui.ingredientClear : ui.toolClear;

  if (!optionsEl || !tagsEl || !countEl || !clearEl) return;

  renderOptions(type, optionsEl);
  renderSelected(type, tagsEl);
  if (type === "ingredients") {
    updateIngredientWallpaper();
  }
  countEl.textContent = `${state[type].length} 项`;
  clearEl.disabled = state[type].length === 0 || state.isLoading;
  updateGenerateButtonState();
  scheduleDesktopPanelHeightSync();
}

function parseStoreLoadedTime(storeData) {
  if (!storeData || !storeData.loadedAt) return "";
  const date = new Date(storeData.loadedAt);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleString();
}

function intersect(listA, listB) {
  const set = new Set(listB || []);
  return (listA || []).filter((item) => set.has(item));
}

function splitMarkdownRow(line) {
  const value = String(line || "").trim();
  if (!value.startsWith("|")) return [];
  return value
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((cell) => cell.trim());
}

function parseMarkdownLink(cellText) {
  const linkTextMatch = String(cellText || "").match(/\[([^\]]+)\]/);
  const linkUrlMatch = String(cellText || "").match(/\((https?:\/\/[^)\s]+)\)/);
  if (!linkUrlMatch) return null;
  return {
    text: linkTextMatch ? linkTextMatch[1].trim() : "查看链接",
    url: linkUrlMatch[1].trim(),
  };
}

function parseMarkdownLinks(text) {
  return [...String(text || "").matchAll(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g)].map((match) => ({
    text: String(match[1] || "").trim() || "查看链接",
    url: String(match[2] || "").trim(),
  }));
}

function isBilibiliUrl(url) {
  return /^https?:\/\/(?:www\.)?bilibili\.com\/video\/.+/i.test(String(url || "").trim());
}

function splitIngredients(value) {
  const raw = String(value || "")
    .replace(/\s+/g, " ")
    .trim();
  if (!raw) return [];

  return raw
    .split(/[、,，/+\s]+/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function sortIngredientsForMatch(ingredients) {
  return [...ingredients].sort((a, b) => {
    const indexA = INGREDIENT_ORDER_INDEX[a];
    const indexB = INGREDIENT_ORDER_INDEX[b];
    const safeA = Number.isInteger(indexA) ? indexA : 9999;
    const safeB = Number.isInteger(indexB) ? indexB : 9999;
    if (safeA !== safeB) return safeA - safeB;
    return String(a).localeCompare(String(b), "zh-CN");
  });
}

function buildComboKey(ingredients) {
  return sortIngredientsForMatch(Array.from(new Set(ingredients))).join("|");
}

function normalizeUrlForDedupe(rawUrl) {
  const text = String(rawUrl || "").trim();
  if (!text) return "";
  try {
    const parsed = new URL(text);
    const path = parsed.pathname.replace(/\/+$/, "");
    return `${parsed.origin}${path}`;
  } catch {
    return text.replace(/[?#].*$/, "").replace(/\/+$/, "");
  }
}

function isBilibiliUrl(rawUrl) {
  const text = String(rawUrl || "").trim();
  if (!text) return false;
  try {
    const parsed = new URL(text);
    const hostname = String(parsed.hostname || "").toLowerCase();
    return hostname.endsWith("bilibili.com") || hostname === "b23.tv" || hostname.endsWith(".b23.tv");
  } catch {
    return /(?:bilibili\.com|b23\.tv)/i.test(text);
  }
}

function extractBilibiliVideoDedupeKey(rawUrl) {
  const text = String(rawUrl || "").trim();
  if (!text) return "";

  try {
    const parsed = new URL(text);
    const hostname = String(parsed.hostname || "").toLowerCase();
    if (!hostname.endsWith("bilibili.com")) return "";

    const pathname = String(parsed.pathname || "");
    const bvMatchInPath = pathname.match(/\/video\/(BV[0-9A-Za-z]+)/i);
    if (bvMatchInPath && bvMatchInPath[1]) {
      return `bili:BV:${String(bvMatchInPath[1]).toUpperCase()}`;
    }

    const avMatchInPath = pathname.match(/\/video\/av(\d+)/i);
    if (avMatchInPath && avMatchInPath[1]) {
      return `bili:AV:${avMatchInPath[1]}`;
    }

    const paramsByLowerKey = new Map();
    parsed.searchParams.forEach((value, key) => {
      const normalizedKey = String(key || "").toLowerCase();
      const normalizedValue = String(value || "").trim();
      if (!normalizedKey || !normalizedValue || paramsByLowerKey.has(normalizedKey)) return;
      paramsByLowerKey.set(normalizedKey, normalizedValue);
    });

    const bvid = paramsByLowerKey.get("bvid");
    const bvidMatch = String(bvid || "").match(/^(BV[0-9A-Za-z]+)$/i);
    if (bvidMatch && bvidMatch[1]) {
      return `bili:BV:${String(bvidMatch[1]).toUpperCase()}`;
    }

    const aidRaw = paramsByLowerKey.get("aid") || paramsByLowerKey.get("av") || paramsByLowerKey.get("oid");
    const aidMatch = String(aidRaw || "").match(/^(\d+)$/);
    if (aidMatch && aidMatch[1]) {
      return `bili:AV:${aidMatch[1]}`;
    }

    return "";
  } catch {
    return "";
  }
}

function normalizeRecipeTitleForDedupe(rawTitle) {
  const raw = String(rawTitle || "").trim().toLowerCase();
  if (!raw) return "";
  return raw
    .replace(/[（(][^()（）]{0,20}(教程|做法|附教程|视频|b站|小红书)[^()（）]{0,20}[）)]/gi, "")
    .replace(/(教程|做法|附教程|视频|完整版|家常版|家常)/g, "")
    .replace(/[\s\-_/|:：,，.。!！?？~～'"“”‘’`·【】\[\]()（）]/g, "")
    .replace(/[^a-z0-9\u4e00-\u9fa5]/gi, "");
}

function scoreItemForDedupe(item) {
  const url = String((item && item.url) || "").trim();
  const type = String((item && item.type) || "");
  const linkText = String((item && item.linkText) || "");
  let score = 0;

  const bilibiliVideoKey = extractBilibiliVideoDedupeKey(url);
  if (bilibiliVideoKey) {
    score += 120;
  } else if (isBilibiliUrl(url)) {
    score += 100;
  }
  if (/b站|bilibili/i.test(type)) score += 20;
  if (/视频|教程/i.test(linkText)) score += 8;
  if (String((item && item.title) || "").trim()) score += 2;

  return score;
}

function shouldPreferItem(nextItem, currentItem) {
  const nextScore = scoreItemForDedupe(nextItem);
  const currentScore = scoreItemForDedupe(currentItem);
  if (nextScore !== currentScore) return nextScore > currentScore;

  const nextOrder = Number.isFinite(Number(nextItem && nextItem.order)) ? Number(nextItem.order) : Number.MAX_SAFE_INTEGER;
  const currentOrder = Number.isFinite(Number(currentItem && currentItem.order))
    ? Number(currentItem.order)
    : Number.MAX_SAFE_INTEGER;
  if (nextOrder !== currentOrder) return nextOrder < currentOrder;

  const nextTitleLen = String((nextItem && nextItem.title) || "").trim().length;
  const currentTitleLen = String((currentItem && currentItem.title) || "").trim().length;
  if (nextTitleLen !== currentTitleLen) return nextTitleLen > currentTitleLen;

  return false;
}

function buildRecipeDedupeKey(item) {
  const titleKey = normalizeRecipeTitleForDedupe(item && (item.title || item.comboTitle || ""));
  const ingredientList =
    Array.isArray(item && item.ingredients) && item.ingredients.length > 0
      ? item.ingredients
      : Array.isArray(item && item.requiredIngredients) && item.requiredIngredients.length > 0
        ? item.requiredIngredients
        : Array.isArray(item && item._hitIngredients)
          ? item._hitIngredients
          : [];
  const ingredientKey = buildComboKey(
    ingredientList
      .map((name) => String(name || "").trim())
      .filter((name) => name.length > 0)
  );

  if (titleKey && ingredientKey) return `${titleKey}||${ingredientKey}`;
  if (titleKey) return `title:${titleKey}`;
  return "";
}

function dedupeItemsByRecipe(items) {
  const grouped = new Map();
  const passthrough = [];

  (Array.isArray(items) ? items : []).forEach((item, index) => {
    const key = buildRecipeDedupeKey(item);
    if (!key) {
      passthrough.push({ item, index });
      return;
    }
    const existing = grouped.get(key);
    if (!existing) {
      grouped.set(key, { item, index });
      return;
    }
    if (shouldPreferItem(item, existing.item)) {
      existing.item = item;
    }
  });

  return [...Array.from(grouped.values()), ...passthrough]
    .sort((a, b) => a.index - b.index)
    .map((entry) => entry.item);
}

function isTutorialLikeItem(item) {
  const url = String((item && item.url) || "").trim();
  if (!url) return false;
  if (isBilibiliUrl(url)) return true;

  const mergedText = [
    item && item.title,
    item && item.comboTitle,
    item && item.sectionTitle,
    item && item.linkText,
    item && item.type,
  ]
    .map((value) => String(value || "").trim())
    .filter(Boolean)
    .join(" ");

  const tutorialPattern =
    /(教程|做法|步骤|食谱|教学|怎么做|下厨|recipe|how\s*to|cook|视频|b站|bilibili)/i;
  if (tutorialPattern.test(mergedText)) return true;

  return false;
}

function dedupeItemsByLink(items) {
  const seen = new Map();
  (Array.isArray(items) ? items : []).forEach((item) => {
    const dedupeKey = buildLinkIdentityKey(item);
    if (!dedupeKey) return;
    const existing = seen.get(dedupeKey);
    if (!existing) {
      seen.set(dedupeKey, item);
      return;
    }
    if (shouldPreferItem(item, existing)) {
      seen.set(dedupeKey, item);
    }
  });
  return Array.from(seen.values());
}

function buildLinkIdentityKey(item) {
  return (
    extractBilibiliVideoDedupeKey(item && item.url) ||
    normalizeUrlForDedupe(item && item.url) ||
    `${String((item && item.title) || "").trim()}||${String((item && item.type) || "").trim()}||${String(
      ((item && item.ingredients) || []).join("|")
    ).trim()}`
  );
}

function buildItemIdentityKeys(item) {
  return Array.from(
    new Set([buildRecipeDedupeKey(item), buildLinkIdentityKey(item)].filter((value) => String(value || "").trim()))
  );
}

function excludeItemsPresentInBase(items, baseItems) {
  const baseKeys = new Set();
  (Array.isArray(baseItems) ? baseItems : []).forEach((item) => {
    buildItemIdentityKeys(item).forEach((key) => baseKeys.add(key));
  });

  return (Array.isArray(items) ? items : []).filter((item) => {
    const keys = buildItemIdentityKeys(item);
    if (keys.length === 0) return true;
    return !keys.some((key) => baseKeys.has(key));
  });
}

function setSuggestedIngredients(nextList) {
  const next = sortIngredientsForMatch(Array.from(new Set(nextList || [])));
  const current = Array.isArray(state.suggestedIngredients) ? state.suggestedIngredients : [];
  if (current.length === next.length && current.every((item, index) => item === next[index])) {
    return false;
  }
  state.suggestedIngredients = next;
  return true;
}

function computeSuggestedIngredients(selectedIngredients, combos) {
  if (!Array.isArray(selectedIngredients) || selectedIngredients.length === 0) return [];
  const selectedSet = new Set(selectedIngredients);
  const suggestions = new Set();

  (Array.isArray(combos) ? combos : []).forEach((combo) => {
    const required = Array.isArray(combo.requiredIngredients) ? combo.requiredIngredients : [];
    if (required.length === 0) return;
    const containsAllSelected = selectedIngredients.every((ingredient) => required.includes(ingredient));
    if (!containsAllSelected) return;
    required.forEach((ingredient) => {
      if (!selectedSet.has(ingredient) && EMOJI_BY_LABEL.ingredients[ingredient]) {
        suggestions.add(ingredient);
      }
    });
  });

  return sortIngredientsForMatch([...suggestions]);
}

async function refreshIngredientSuggestions() {
  const requestToken = ++suggestionRefreshToken;
  const selectedIngredients = [...state.ingredients];

  if (selectedIngredients.length === 0) {
    const changed = setSuggestedIngredients([]);
    setIngredientSuggestStatus("选中食材后，我会把能搭配的食材悄悄发亮提示你。");
    if (changed) render("ingredients");
    return;
  }

  setIngredientSuggestStatus("我在帮你找能搭配的食材...");

  let timeoutId;
  try {
    const controller = new AbortController();
    timeoutId = setTimeout(() => controller.abort(), 8_000);
    const storeData = await loadStore(controller.signal);
    if (requestToken !== suggestionRefreshToken) return;

    const suggestions = computeSuggestedIngredients(selectedIngredients, storeData.combos).filter(
      (ingredient) => !selectedIngredients.includes(ingredient)
    );
    const changed = setSuggestedIngredients(suggestions);
    if (suggestions.length > 0) {
      setIngredientSuggestStatus(`给你标亮了 ${suggestions.length} 个搭配食材，点点看。`);
    } else {
      setIngredientSuggestStatus("这组食材暂时没有更多搭配提示。");
    }
    if (changed) render("ingredients");
  } catch (error) {
    if (requestToken !== suggestionRefreshToken) return;
    const changed = setSuggestedIngredients([]);
    if (error && error.name === "AbortError") {
      setIngredientSuggestStatus("搭配提示加载有点慢，稍后再试一次。");
    } else {
      setIngredientSuggestStatus("搭配提示暂时读取失败，稍后再试。");
    }
    if (changed) render("ingredients");
  } finally {
    if (timeoutId) clearTimeout(timeoutId);
  }
}

function parseComboIngredientsFromHeading(headingText) {
  const title = String(headingText || "").trim();
  const match = title.match(/搭配[^：:]*[：:]\s*(.+)$/);
  if (!match) return [];
  return String(match[1] || "")
    .split(/\s*\+\s*/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function parsePlusSeparatedIngredients(text) {
  return String(text || "")
    .split(/\s*\+\s*/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function resolveKnownIngredientsFromText(text) {
  let remaining = String(text || "")
    .replace(/[()（）]/g, " ")
    .replace(/[：:]/g, " ")
    .trim();
  if (!remaining) return [];

  const matches = [];
  INGREDIENT_TEXT_MATCHERS.forEach(({ token, label }) => {
    if (!remaining.includes(token)) return;
    if (!matches.includes(label)) {
      matches.push(label);
    }
    remaining = remaining.split(token).join(" ");
  });

  return sortIngredientsForMatch(matches);
}

function splitListItemTypeAndContent(line) {
  const raw = String(line || "").replace(/^-+\s*/, "").trim();
  if (!raw) return null;

  const firstBracketIndex = raw.indexOf("[");
  if (firstBracketIndex < 0) return null;

  const type = raw
    .slice(0, firstBracketIndex)
    .replace(/[：:]\s*$/, "")
    .trim();
  const content = raw.slice(firstBracketIndex).trim();
  if (!content) return null;

  return {
    type: type || "教程",
    content,
  };
}

function parseDishLinksMarkdown(markdownText) {
  const lines = String(markdownText || "").split(/\r?\n/);
  const combosByKey = new Map();
  const dedupeItemKey = new Set();
  let currentH2 = "";
  let currentH3 = "";
  let rowSerial = 0;

  lines.forEach((rawLine) => {
    const line = String(rawLine || "").trim();
    const h2Match = line.match(/^##\s+\d+\.\s*(.+)$/);
    if (h2Match) {
      currentH2 = h2Match[1].trim();
      currentH3 = "";
      return;
    }
    const h3Match = line.match(/^###\s+\d+\.\d+\s*(.+)$/);
    if (h3Match) {
      currentH3 = h3Match[1].trim();
      return;
    }

    if (!line.startsWith("|")) return;

    const cells = splitMarkdownRow(line);
    if (cells.length < 5) return;
    if (cells[0] === "序号" || /^-+$/.test(cells[0])) return;

    const link = parseMarkdownLink(cells[4]);
    if (!link || !link.url) return;

    const parsedIngredients = splitIngredients(cells[3]);
    const headingIngredients = parseComboIngredientsFromHeading(currentH2);
    const candidateIngredients =
      parsedIngredients.length > 0
        ? parsedIngredients
        : headingIngredients.length > 0
          ? headingIngredients
          : [];
    if (candidateIngredients.length === 0) return;

    const requiredIngredients = sortIngredientsForMatch(Array.from(new Set(candidateIngredients)));
    const comboKey = buildComboKey(requiredIngredients);
    if (!comboKey) return;

    const comboSection = currentH3 || currentH2 || "文档表格";
    let combo = combosByKey.get(comboKey);
    if (!combo) {
      combo = {
        sectionTitle: comboSection,
        comboName: requiredIngredients.join(" + "),
        requiredIngredients,
        items: [],
        _firstSeen: rowSerial,
      };
      combosByKey.set(comboKey, combo);
    }

    const title = cells[2] || "做法参考";
    const type = cells[1] || "资料";
    const itemKey = `${comboKey}||${type}||${title}||${link.url}`;
    if (dedupeItemKey.has(itemKey)) return;
    dedupeItemKey.add(itemKey);

    rowSerial += 1;
    combo.items.push({
      order: Number.parseInt(cells[0], 10) || combo.items.length + 1,
      type,
      title,
      ingredients: requiredIngredients,
      requiredIngredients: [...requiredIngredients],
      comboName: combo.comboName,
      comboTitle: combo.sectionTitle,
      sectionTitle: comboSection,
      url: link.url,
      linkText: link.text || "查看链接",
      _rowSerial: rowSerial,
    });
  });

  const combos = Array.from(combosByKey.values())
    .filter((combo) => Array.isArray(combo.items) && combo.items.length > 0)
    .sort((a, b) => (a._firstSeen || 0) - (b._firstSeen || 0));

  return {
    combos,
    items: combos.flatMap((combo) => combo.items),
  };
}

function parseVegetableInternalPairingsMarkdown(markdownText) {
  const lines = String(markdownText || "").split(/\r?\n/);
  const combosByKey = new Map();
  const dedupeItemKey = new Set();
  let currentH2 = "";
  let currentHeadingTitle = "";
  let currentRequiredIngredients = [];
  let rowSerial = 0;

  lines.forEach((rawLine) => {
    const line = String(rawLine || "").trim();
    const h2Match = line.match(/^##\s+\d+\.\s*(.+)$/);
    if (h2Match) {
      currentH2 = h2Match[1].trim();
      currentHeadingTitle = "";
      currentRequiredIngredients = [];
      return;
    }

    const h3Match = line.match(/^###\s+\d+\.\s*(.+)$/);
    if (h3Match) {
      const headingText = h3Match[1].trim();
      const headingIngredients = sortIngredientsForMatch(
        Array.from(new Set(parsePlusSeparatedIngredients(headingText)))
      );
      if (headingIngredients.length === 0) {
        currentHeadingTitle = "";
        currentRequiredIngredients = [];
        return;
      }

      currentHeadingTitle = headingText;
      currentRequiredIngredients = headingIngredients;
      const comboKey = buildComboKey(headingIngredients);
      if (!comboKey || combosByKey.has(comboKey)) return;
      combosByKey.set(comboKey, {
        sectionTitle: currentH2 || "蔬菜内部组合",
        comboName: headingIngredients.join(" + "),
        requiredIngredients: headingIngredients,
        items: [],
        _firstSeen: rowSerial,
      });
      return;
    }

    if (!line.startsWith("-")) return;
    if (!currentHeadingTitle || currentRequiredIngredients.length === 0) return;

    const parsedListItem = splitListItemTypeAndContent(line);
    if (!parsedListItem) return;
    const rawType = String(parsedListItem.type || "").trim();
    const content = String(parsedListItem.content || "").trim();
    if (!content) return;

    const links = parseMarkdownLinks(content);
    if (links.length === 0) return;

    const comboKey = buildComboKey(currentRequiredIngredients);
    if (!comboKey) return;
    const combo = combosByKey.get(comboKey);
    if (!combo) return;

    links.forEach((link) => {
      if (!link || !link.url) return;
      const itemKey = `${comboKey}||${rawType}||${normalizeUrlForDedupe(link.url)}`;
      if (dedupeItemKey.has(itemKey)) return;
      dedupeItemKey.add(itemKey);

      rowSerial += 1;
      combo.items.push({
        order: combo.items.length + 1,
        type: rawType || "教程",
        title: link.text || "做法参考",
        ingredients: [...currentRequiredIngredients],
        requiredIngredients: [...currentRequiredIngredients],
        comboName: combo.comboName,
        comboTitle: currentHeadingTitle,
        sectionTitle: combo.sectionTitle,
        url: link.url,
        linkText: "查看教程",
        _rowSerial: rowSerial,
      });
    });
  });

  const combos = Array.from(combosByKey.values())
    .map((combo) => ({
      ...combo,
      items: dedupeItemsByLink(combo.items),
    }))
    .filter((combo) => Array.isArray(combo.items) && combo.items.length > 0)
    .sort((a, b) => (a._firstSeen || 0) - (b._firstSeen || 0));

  return {
    combos,
    items: combos.flatMap((combo) => combo.items),
  };
}

function parseLowFrequencySupplementMarkdown(markdownText) {
  const lines = String(markdownText || "").split(/\r?\n/);
  const combosByKey = new Map();
  const dedupeItemKey = new Set();
  let currentSectionTitle = "";
  let currentMainIngredient = "";
  let rowSerial = 0;

  lines.forEach((rawLine) => {
    const line = String(rawLine || "").trim();
    const h2Match = line.match(/^##\s+\d+\.\s*(.+)$/);
    if (h2Match) {
      currentSectionTitle = h2Match[1].trim();
      currentMainIngredient = resolveKnownIngredientsFromText(currentSectionTitle)[0] || "";
      return;
    }

    if (!line.startsWith("|")) return;

    const cells = splitMarkdownRow(line);
    if (cells.length < 4) return;
    if (cells[0] === "搭配食材" || /^-+$/.test(cells[0])) return;
    if (!currentMainIngredient) return;

    const pairingIngredients = resolveKnownIngredientsFromText(cells[0]);
    if (pairingIngredients.length === 0) return;

    const links = [
      ...parseMarkdownLinks(cells[1]).map((link) => ({
        ...link,
        type: "原始直达",
        linkText: "查看原始链接",
      })),
      ...parseMarkdownLinks(cells[2]).map((link) => ({
        ...link,
        type: "补充直达",
        linkText: "查看补充链接",
      })),
    ];
    if (links.length === 0) return;

    pairingIngredients.forEach((pairingIngredient) => {
      const requiredIngredients = sortIngredientsForMatch([currentMainIngredient, pairingIngredient]);
      if (requiredIngredients.length < 2) return;

      const comboKey = buildComboKey(requiredIngredients);
      if (!comboKey) return;

      let combo = combosByKey.get(comboKey);
      if (!combo) {
        combo = {
          sectionTitle: `低频补强：${currentMainIngredient}`,
          comboName: requiredIngredients.join(" + "),
          requiredIngredients,
          items: [],
          _firstSeen: rowSerial,
        };
        combosByKey.set(comboKey, combo);
      }

      links.forEach((link) => {
        if (!link || !link.url) return;
        const itemKey = `${comboKey}||${link.type}||${normalizeUrlForDedupe(link.url)}`;
        if (dedupeItemKey.has(itemKey)) return;
        dedupeItemKey.add(itemKey);

        rowSerial += 1;
        combo.items.push({
          order: combo.items.length + 1,
          type: link.type,
          title: link.text || `${combo.comboName} 做法参考`,
          ingredients: [...requiredIngredients],
          requiredIngredients: [...requiredIngredients],
          comboName: combo.comboName,
          comboTitle: combo.comboName,
          sectionTitle: combo.sectionTitle,
          url: link.url,
          linkText: link.linkText,
          _rowSerial: rowSerial,
        });
      });
    });
  });

  const combos = Array.from(combosByKey.values())
    .map((combo) => ({
      ...combo,
      items: dedupeItemsByLink(combo.items),
    }))
    .filter((combo) => Array.isArray(combo.items) && combo.items.length > 0)
    .sort((a, b) => (a._firstSeen || 0) - (b._firstSeen || 0));

  return {
    combos,
    items: combos.flatMap((combo) => combo.items),
  };
}

function parseDirectProteinTutorialMarkdown(markdownText, config = {}) {
  const proteinLabel = String(config.proteinLabel || "").trim();
  const fallbackSection = String(config.fallbackSection || `${proteinLabel}搭配`).trim();
  const fallbackTitle = String(config.fallbackTitle || `${proteinLabel}教程`).trim();
  if (!proteinLabel) {
    return {
      combos: [],
      items: [],
    };
  }

  const lines = String(markdownText || "").split(/\r?\n/);
  const combosByKey = new Map();
  const dedupeItemKey = new Set();
  let currentH2 = "";
  let currentH3 = "";
  let rowSerial = 0;

  lines.forEach((rawLine) => {
    const line = String(rawLine || "").trim();
    const h2Match = line.match(/^##\s+\d+\.\s*(.+)$/);
    if (h2Match) {
      currentH2 = h2Match[1].trim();
      currentH3 = "";
      return;
    }
    const h3Match = line.match(/^###\s+\d+\.\d+\s*(.+)$/);
    if (h3Match) {
      currentH3 = h3Match[1].trim();
      return;
    }

    if (!line.startsWith("|")) return;

    const cells = splitMarkdownRow(line);
    if (cells.length < 8) return;
    if (cells[0] === "序号" || /^-+$/.test(cells[0])) return;

    const allUrls = [...line.matchAll(/https?:\/\/[^)\s]+/g)].map((match) => match[0].trim());
    const bilibiliUrl = allUrls.find((url) => isBilibiliUrl(url));
    if (!bilibiliUrl) return;
    const bilibiliLink = {
      text: "查看视频",
      url: bilibiliUrl,
    };

    const freshIngredients = splitIngredients(cells[1]);
    const requiredIngredients = sortIngredientsForMatch(Array.from(new Set([proteinLabel, ...freshIngredients])));
    if (requiredIngredients.length === 0) return;

    const comboKey = buildComboKey(requiredIngredients);
    if (!comboKey) return;

    const comboSection = currentH3 || currentH2 || fallbackSection;
    let combo = combosByKey.get(comboKey);
    if (!combo) {
      combo = {
        sectionTitle: comboSection,
        comboName: requiredIngredients.join(" + "),
        requiredIngredients,
        items: [],
        _firstSeen: rowSerial,
      };
      combosByKey.set(comboKey, combo);
    }

    const title = String(cells[2] || "").trim() || fallbackTitle;
    const itemKey = `${comboKey}||${title}||${normalizeUrlForDedupe(bilibiliLink.url)}`;
    if (dedupeItemKey.has(itemKey)) return;
    dedupeItemKey.add(itemKey);

    rowSerial += 1;
    combo.items.push({
      order: Number.parseInt(cells[0], 10) || combo.items.length + 1,
      type: "B站视频",
      title,
      ingredients: [...requiredIngredients],
      requiredIngredients: [...requiredIngredients],
      comboName: combo.comboName,
      comboTitle: combo.sectionTitle,
      sectionTitle: comboSection,
      url: bilibiliLink.url,
      linkText: "查看视频",
      _rowSerial: rowSerial,
    });
  });

  const combos = Array.from(combosByKey.values())
    .map((combo) => ({
      ...combo,
      items: dedupeItemsByLink(combo.items),
    }))
    .filter((combo) => Array.isArray(combo.items) && combo.items.length > 0)
    .sort((a, b) => (a._firstSeen || 0) - (b._firstSeen || 0));

  return {
    combos,
    items: combos.flatMap((combo) => combo.items),
  };
}

function parseChickenBreastDirectMarkdown(markdownText) {
  return parseDirectProteinTutorialMarkdown(markdownText, {
    proteinLabel: "鸡胸肉",
    fallbackSection: "鸡胸肉搭配",
    fallbackTitle: "鸡胸肉教程",
  });
}

function parseChickenThighDirectMarkdown(markdownText) {
  return parseDirectProteinTutorialMarkdown(markdownText, {
    proteinLabel: "鸡腿肉",
    fallbackSection: "鸡腿肉搭配",
    fallbackTitle: "鸡腿肉教程",
  });
}

function parseChickenWingDirectMarkdown(markdownText) {
  return parseDirectProteinTutorialMarkdown(markdownText, {
    proteinLabel: "鸡翅",
    fallbackSection: "鸡翅搭配",
    fallbackTitle: "鸡翅教程",
  });
}

function parseDuckBreastDirectMarkdown(markdownText) {
  return parseDirectProteinTutorialMarkdown(markdownText, {
    proteinLabel: "鸭胸肉",
    fallbackSection: "鸭胸肉搭配",
    fallbackTitle: "鸭胸肉教程",
  });
}

function parseLuncheonMeatDirectMarkdown(markdownText) {
  return parseDirectProteinTutorialMarkdown(markdownText, {
    proteinLabel: "午餐肉",
    fallbackSection: "午餐肉搭配",
    fallbackTitle: "午餐肉教程",
  });
}

function parseMincedMeatDirectMarkdown(markdownText) {
  return parseDirectProteinTutorialMarkdown(markdownText, {
    proteinLabel: "肉末",
    fallbackSection: "肉末搭配",
    fallbackTitle: "肉末教程",
  });
}

function parsePorkBellyDirectMarkdown(markdownText) {
  return parseDirectProteinTutorialMarkdown(markdownText, {
    proteinLabel: "五花肉",
    fallbackSection: "五花肉搭配",
    fallbackTitle: "五花肉教程",
  });
}

function parsePorkDirectMarkdown(markdownText) {
  return parseDirectProteinTutorialMarkdown(markdownText, {
    proteinLabel: "猪肉",
    fallbackSection: "猪肉搭配",
    fallbackTitle: "猪肉教程",
  });
}

function parsePorkTenderloinDirectMarkdown(markdownText) {
  return parseDirectProteinTutorialMarkdown(markdownText, {
    proteinLabel: "里脊肉",
    fallbackSection: "里脊肉搭配",
    fallbackTitle: "里脊肉教程",
  });
}

function parseBeefDirectMarkdown(markdownText) {
  return parseDirectProteinTutorialMarkdown(markdownText, {
    proteinLabel: "牛肉",
    fallbackSection: "牛肉搭配",
    fallbackTitle: "牛肉教程",
  });
}

function parseRibsDirectMarkdown(markdownText) {
  return parseDirectProteinTutorialMarkdown(markdownText, {
    proteinLabel: "排骨",
    fallbackSection: "排骨搭配",
    fallbackTitle: "排骨教程",
  });
}

function parseSausageDirectMarkdown(markdownText) {
  return parseDirectProteinTutorialMarkdown(markdownText, {
    proteinLabel: "腊肠",
    fallbackSection: "腊肠搭配",
    fallbackTitle: "腊肠教程",
  });
}

function parseShrimpDirectMarkdown(markdownText) {
  return parseDirectProteinTutorialMarkdown(markdownText, {
    proteinLabel: "虾仁",
    fallbackSection: "虾仁搭配",
    fallbackTitle: "虾仁教程",
  });
}

function parseFishFilletDirectMarkdown(markdownText) {
  return parseDirectProteinTutorialMarkdown(markdownText, {
    proteinLabel: "鱼片",
    fallbackSection: "鱼片搭配",
    fallbackTitle: "鱼片教程",
  });
}

function parseSalmonDirectMarkdown(markdownText) {
  return parseDirectProteinTutorialMarkdown(markdownText, {
    proteinLabel: "三文鱼",
    fallbackSection: "三文鱼搭配",
    fallbackTitle: "三文鱼教程",
  });
}

function parseCodDirectMarkdown(markdownText) {
  return parseDirectProteinTutorialMarkdown(markdownText, {
    proteinLabel: "鳕鱼",
    fallbackSection: "鳕鱼搭配",
    fallbackTitle: "鳕鱼教程",
  });
}

function parseHairtailDirectMarkdown(markdownText) {
  return parseDirectProteinTutorialMarkdown(markdownText, {
    proteinLabel: "带鱼",
    fallbackSection: "带鱼搭配",
    fallbackTitle: "带鱼教程",
  });
}

function parseClamDirectMarkdown(markdownText) {
  return parseDirectProteinTutorialMarkdown(markdownText, {
    proteinLabel: "蛤蜊",
    fallbackSection: "蛤蜊搭配",
    fallbackTitle: "蛤蜊教程",
  });
}

function parseSquidDirectMarkdown(markdownText) {
  return parseDirectProteinTutorialMarkdown(markdownText, {
    proteinLabel: "鱿鱼",
    fallbackSection: "鱿鱼搭配",
    fallbackTitle: "鱿鱼教程",
  });
}

function parseScallopDirectMarkdown(markdownText) {
  return parseDirectProteinTutorialMarkdown(markdownText, {
    proteinLabel: "扇贝",
    fallbackSection: "扇贝搭配",
    fallbackTitle: "扇贝教程",
  });
}

function parseRiceCakesDirectMarkdown(markdownText) {
  return parseDirectProteinTutorialMarkdown(markdownText, {
    proteinLabel: "年糕",
    fallbackSection: "年糕搭配",
    fallbackTitle: "年糕教程",
  });
}

function parseDumplingWrapperDirectMarkdown(markdownText) {
  return parseDirectProteinTutorialMarkdown(markdownText, {
    proteinLabel: "饺子皮",
    fallbackSection: "饺子皮搭配",
    fallbackTitle: "饺子皮教程",
  });
}

function parseWontonWrapperDirectMarkdown(markdownText) {
  return parseDirectProteinTutorialMarkdown(markdownText, {
    proteinLabel: "馄饨皮",
    fallbackSection: "馄饨皮搭配",
    fallbackTitle: "馄饨皮教程",
  });
}

function parseToastDirectMarkdown(markdownText) {
  return parseDirectProteinTutorialMarkdown(markdownText, {
    proteinLabel: "吐司",
    fallbackSection: "吐司搭配",
    fallbackTitle: "吐司教程",
  });
}

function parseMantouDirectMarkdown(markdownText) {
  return parseDirectProteinTutorialMarkdown(markdownText, {
    proteinLabel: "馒头",
    fallbackSection: "馒头搭配",
    fallbackTitle: "馒头教程",
  });
}

function parseOatsDirectMarkdown(markdownText) {
  return parseDirectProteinTutorialMarkdown(markdownText, {
    proteinLabel: "燕麦",
    fallbackSection: "燕麦搭配",
    fallbackTitle: "燕麦教程",
  });
}

function parseRiceDirectMarkdown(markdownText) {
  return parseDirectProteinTutorialMarkdown(markdownText, {
    proteinLabel: "米饭",
    fallbackSection: "米饭搭配",
    fallbackTitle: "米饭教程",
  });
}

function parseNoodlesDirectMarkdown(markdownText) {
  return parseDirectProteinTutorialMarkdown(markdownText, {
    proteinLabel: "面条",
    fallbackSection: "面条搭配",
    fallbackTitle: "面条教程",
  });
}

function parseDriedNoodlesDirectMarkdown(markdownText) {
  return parseDirectProteinTutorialMarkdown(markdownText, {
    proteinLabel: "挂面",
    fallbackSection: "挂面搭配",
    fallbackTitle: "挂面教程",
  });
}

function parsePastaDirectMarkdown(markdownText) {
  return parseDirectProteinTutorialMarkdown(markdownText, {
    proteinLabel: "意面",
    fallbackSection: "意面搭配",
    fallbackTitle: "意面教程",
  });
}

function parseRiceNoodlesDirectMarkdown(markdownText) {
  return parseDirectProteinTutorialMarkdown(markdownText, {
    proteinLabel: "米粉",
    fallbackSection: "米粉搭配",
    fallbackTitle: "米粉教程",
  });
}

function parseFlatRiceNoodlesDirectMarkdown(markdownText) {
  return parseDirectProteinTutorialMarkdown(markdownText, {
    proteinLabel: "河粉",
    fallbackSection: "河粉搭配",
    fallbackTitle: "河粉教程",
  });
}

const DIRECT_TUTORIAL_SOURCES = [
  {
    path: "/beef-direct-tutorial-links.md",
    proteinLabel: "牛肉",
    parser: parseBeefDirectMarkdown,
  },
  {
    path: "/chicken-breast-direct-tutorial-links.md",
    proteinLabel: "鸡胸肉",
    parser: parseChickenBreastDirectMarkdown,
  },
  {
    path: "/chicken-thigh-direct-tutorial-links.md",
    proteinLabel: "鸡腿肉",
    parser: parseChickenThighDirectMarkdown,
  },
  {
    path: "/chicken-wing-direct-tutorial-links.md",
    proteinLabel: "鸡翅",
    parser: parseChickenWingDirectMarkdown,
  },
  {
    path: "/duck-breast-direct-tutorial-links.md",
    proteinLabel: "鸭胸肉",
    parser: parseDuckBreastDirectMarkdown,
  },
  {
    path: "/luncheon-meat-direct-tutorial-links.md",
    proteinLabel: "午餐肉",
    parser: parseLuncheonMeatDirectMarkdown,
  },
  {
    path: "/minced-meat-direct-tutorial-links.md",
    proteinLabel: "肉末",
    parser: parseMincedMeatDirectMarkdown,
  },
  {
    path: "/pork-belly-direct-tutorial-links.md",
    proteinLabel: "五花肉",
    parser: parsePorkBellyDirectMarkdown,
  },
  {
    path: "/pork-direct-tutorial-links.md",
    proteinLabel: "猪肉",
    parser: parsePorkDirectMarkdown,
  },
  {
    path: "/pork-tenderloin-direct-tutorial-links.md",
    proteinLabel: "里脊肉",
    parser: parsePorkTenderloinDirectMarkdown,
  },
  {
    path: "/ribs-direct-tutorial-links.md",
    proteinLabel: "排骨",
    parser: parseRibsDirectMarkdown,
  },
  {
    path: "/sausage-direct-tutorial-links.md",
    proteinLabel: "腊肠",
    parser: parseSausageDirectMarkdown,
  },
  {
    path: "/shrimp-direct-tutorial-links.md",
    proteinLabel: "虾仁",
    parser: parseShrimpDirectMarkdown,
  },
  {
    path: "/fish-fillet-direct-tutorial-links.md",
    proteinLabel: "鱼片",
    parser: parseFishFilletDirectMarkdown,
  },
  {
    path: "/salmon-direct-tutorial-links.md",
    proteinLabel: "三文鱼",
    parser: parseSalmonDirectMarkdown,
  },
  {
    path: "/cod-direct-tutorial-links.md",
    proteinLabel: "鳕鱼",
    parser: parseCodDirectMarkdown,
  },
  {
    path: "/hairtail-direct-tutorial-links.md",
    proteinLabel: "带鱼",
    parser: parseHairtailDirectMarkdown,
  },
  {
    path: "/clam-direct-tutorial-links.md",
    proteinLabel: "蛤蜊",
    parser: parseClamDirectMarkdown,
  },
  {
    path: "/squid-direct-tutorial-links.md",
    proteinLabel: "鱿鱼",
    parser: parseSquidDirectMarkdown,
  },
  {
    path: "/scallop-direct-tutorial-links.md",
    proteinLabel: "扇贝",
    parser: parseScallopDirectMarkdown,
  },
  {
    path: "/rice-cakes-direct-tutorial-links.md",
    proteinLabel: "年糕",
    parser: parseRiceCakesDirectMarkdown,
  },
  {
    path: "/dumpling-wrapper-direct-tutorial-links.md",
    proteinLabel: "饺子皮",
    parser: parseDumplingWrapperDirectMarkdown,
  },
  {
    path: "/wonton-wrapper-direct-tutorial-links.md",
    proteinLabel: "馄饨皮",
    parser: parseWontonWrapperDirectMarkdown,
  },
  {
    path: "/toast-direct-tutorial-links.md",
    proteinLabel: "吐司",
    parser: parseToastDirectMarkdown,
  },
  {
    path: "/mantou-direct-tutorial-links.md",
    proteinLabel: "馒头",
    parser: parseMantouDirectMarkdown,
  },
  {
    path: "/oats-direct-tutorial-links.md",
    proteinLabel: "燕麦",
    parser: parseOatsDirectMarkdown,
  },
  {
    path: "/rice-direct-tutorial-links.md",
    proteinLabel: "米饭",
    parser: parseRiceDirectMarkdown,
  },
  {
    path: "/noodles-direct-tutorial-links.md",
    proteinLabel: "面条",
    parser: parseNoodlesDirectMarkdown,
  },
  {
    path: "/dried-noodles-direct-tutorial-links.md",
    proteinLabel: "挂面",
    parser: parseDriedNoodlesDirectMarkdown,
  },
  {
    path: "/pasta-direct-tutorial-links.md",
    proteinLabel: "意面",
    parser: parsePastaDirectMarkdown,
  },
  {
    path: "/rice-noodles-direct-tutorial-links.md",
    proteinLabel: "米粉",
    parser: parseRiceNoodlesDirectMarkdown,
  },
  {
    path: "/flat-rice-noodles-direct-tutorial-links.md",
    proteinLabel: "河粉",
    parser: parseFlatRiceNoodlesDirectMarkdown,
  },
];

function mergeParsedStores(parsedStores) {
  const comboMap = new Map();
  let serial = 0;

  (Array.isArray(parsedStores) ? parsedStores : []).forEach((store) => {
    const combos = Array.isArray(store && store.combos) ? store.combos : [];
    combos.forEach((combo) => {
      const requiredIngredients = sortIngredientsForMatch(
        Array.from(new Set(Array.isArray(combo.requiredIngredients) ? combo.requiredIngredients : []))
      );
      if (requiredIngredients.length === 0) return;
      const containsUnknownIngredient = requiredIngredients.some(
        (ingredient) => !KNOWN_INGREDIENTS.has(ingredient)
      );
      if (containsUnknownIngredient) return;

      const comboKey = buildComboKey(requiredIngredients);
      if (!comboKey) return;

      let mergedCombo = comboMap.get(comboKey);
      if (!mergedCombo) {
        mergedCombo = {
          sectionTitle: combo.sectionTitle || "文档表格",
          comboName: requiredIngredients.join(" + "),
          requiredIngredients,
          items: [],
          _firstSeen: serial++,
        };
        comboMap.set(comboKey, mergedCombo);
      }

      const items = Array.isArray(combo.items) ? combo.items : [];
      items.forEach((item) => {
        mergedCombo.items.push({
          ...item,
          ingredients:
            Array.isArray(item.ingredients) && item.ingredients.length > 0
              ? sortIngredientsForMatch(Array.from(new Set(item.ingredients)))
              : [...requiredIngredients],
          requiredIngredients: [...requiredIngredients],
          comboName: mergedCombo.comboName,
          comboTitle: item.comboTitle || combo.comboTitle || combo.sectionTitle || mergedCombo.sectionTitle,
          sectionTitle: item.sectionTitle || combo.sectionTitle || mergedCombo.sectionTitle,
        });
      });
    });
  });

  const combos = Array.from(comboMap.values())
    .map((combo) => {
      const finalItems = dedupeItemsByLink(combo.items);
      return {
        ...combo,
        items: finalItems,
      };
    })
    .filter((combo) => combo.items.length > 0)
    .sort((a, b) => (a._firstSeen || 0) - (b._firstSeen || 0));

  return {
    combos,
    items: combos.flatMap((combo) => combo.items),
  };
}

function buildMatches(storeData) {
  const selectedIngredients = Array.from(new Set(state.ingredients));
  const selectedSet = new Set(selectedIngredients);
  const combos = Array.isArray(storeData.combos) ? storeData.combos : [];

  function collectMatchedCombos(mode) {
    return combos
      .map((combo) => {
        const required = Array.isArray(combo.requiredIngredients) ? combo.requiredIngredients : [];
        if (required.length === 0) return null;
        const hitIngredients = required.filter((ingredient) => selectedSet.has(ingredient));
        if (hitIngredients.length === 0) return null;

        if (mode === "strict") {
          const canBuildFromSelection = required.every((ingredient) => selectedSet.has(ingredient));
          if (!canBuildFromSelection) return null;
          const unusedSelectedIngredients = selectedIngredients.filter((ingredient) => !required.includes(ingredient));
          return {
            ...combo,
            _matchedSelectedIngredients: hitIngredients,
            _missingRequiredIngredients: [],
            _unusedSelectedIngredients: unusedSelectedIngredients,
          };
        }

        const missingRequiredIngredients = required.filter((ingredient) => !selectedSet.has(ingredient));
        return {
          ...combo,
          _matchedSelectedIngredients: hitIngredients,
          _missingRequiredIngredients: missingRequiredIngredients,
          _unusedSelectedIngredients: [],
        };
      })
      .filter(Boolean)
      .sort((a, b) => {
        if (a._matchedSelectedIngredients.length !== b._matchedSelectedIngredients.length) {
          return b._matchedSelectedIngredients.length - a._matchedSelectedIngredients.length;
        }

        if (mode === "strict") {
          if (a.requiredIngredients.length !== b.requiredIngredients.length) {
            return b.requiredIngredients.length - a.requiredIngredients.length;
          }
          if (a._unusedSelectedIngredients.length !== b._unusedSelectedIngredients.length) {
            return a._unusedSelectedIngredients.length - b._unusedSelectedIngredients.length;
          }
        } else {
          if (a._missingRequiredIngredients.length !== b._missingRequiredIngredients.length) {
            return a._missingRequiredIngredients.length - b._missingRequiredIngredients.length;
          }
          if (a.requiredIngredients.length !== b.requiredIngredients.length) {
            return a.requiredIngredients.length - b.requiredIngredients.length;
          }
        }

        return String(a.comboName || "").localeCompare(String(b.comboName || ""), "zh-CN");
      });
  }

  function finalizeItems(matchedCombos) {
    const items = matchedCombos
      .flatMap((combo) =>
        (Array.isArray(combo.items) ? combo.items : [])
          .slice()
          .sort((a, b) => (a.order || 0) - (b.order || 0))
          .map((item) => {
            const baseIngredients =
              Array.isArray(item.ingredients) && item.ingredients.length > 0
                ? item.ingredients
                : Array.isArray(combo.requiredIngredients)
                  ? combo.requiredIngredients
                  : [];
            const hitIngredients = intersect(selectedIngredients, baseIngredients);
            return {
              ...item,
              _hitIngredients: hitIngredients,
              _comboMatchedSelectedIngredients: combo._matchedSelectedIngredients,
              _comboMissingRequiredIngredients: combo._missingRequiredIngredients,
            };
          })
      );

    const tutorialItems = items.filter((item) => isTutorialLikeItem(item));
    const recipeUniqueItems = dedupeItemsByRecipe(tutorialItems);
    return dedupeItemsByLink(recipeUniqueItems).slice(0, 40);
  }

  const strictMatchedCombos = collectMatchedCombos("strict");
  const strictItems = finalizeItems(strictMatchedCombos);
  const relatedMatchedCombos = collectMatchedCombos("related");
  const relatedItems = excludeItemsPresentInBase(finalizeItems(relatedMatchedCombos), strictItems);
  const uniqueItems = [...strictItems, ...relatedItems];

  return {
    items: uniqueItems,
    strictItems,
    relatedItems,
    strictComboCount: strictMatchedCombos.length,
    relatedComboCount: relatedMatchedCombos.length,
  };
}

function buildCoverageHint(storeData) {
  const combos = Array.isArray(storeData.combos) ? storeData.combos : [];
  const coveredIngredients = new Set(
    combos.flatMap((combo) => (Array.isArray(combo.requiredIngredients) ? combo.requiredIngredients : []))
  );
  const missing = state.ingredients.filter((ingredient) => !coveredIngredients.has(ingredient));
  if (missing.length === 0) return "";
  return `文档暂未覆盖：${missing.join("、")}`;
}

function resolveAppResourceUrl(resourcePath) {
  const normalized = String(resourcePath || "").replace(/^\/+/, "");
  if (typeof window === "undefined" || !window.location) {
    return `./${normalized}`;
  }
  return new URL(normalized, window.location.href).toString();
}

async function loadStore(signal, options = {}) {
  const { forceRefresh = false } = options;
  if (storeCache && !forceRefresh) {
    return storeCache;
  }

  if (typeof window !== "undefined" && window.location && window.location.protocol === "file:") {
    throw new Error("请通过本地服务器打开，不要直接双击 index.html。可在当前目录运行：node local-server.js");
  }

  const [
    baseResponse,
    vegetableInternalResponse,
    lowFrequencyResponse,
    babyCabbageBokChoyResponse,
    doupiFuzhuPingguSeafoodBilibiliResponse,
    ...directResponses
  ] = await Promise.all([
    fetch(resolveAppResourceUrl("/protein-vegetable-dish-links.md"), { signal, cache: "no-store" }),
    fetch(resolveAppResourceUrl("/vegetable-internal-pairings-direct-links.md"), { signal, cache: "no-store" }),
    fetch(resolveAppResourceUrl("/low-frequency-ingredient-pairings-supplement-links.md"), {
      signal,
      cache: "no-store",
    }),
    fetch(resolveAppResourceUrl("/baby-cabbage-bok-choy-pairings-supplement-links.md"), {
      signal,
      cache: "no-store",
    }),
    fetch(resolveAppResourceUrl("/doupi-fuzhu-pinggu-seafood-pairings-supplement-bilibili-links.md"), {
      signal,
      cache: "no-store",
    }),
    ...DIRECT_TUTORIAL_SOURCES.map((source) =>
      fetch(resolveAppResourceUrl(source.path), { signal, cache: "no-store" })
    ),
  ]);
  if (!baseResponse.ok) {
    throw new Error(`文档加载失败 (/protein-vegetable-dish-links.md, ${baseResponse.status})`);
  }
  if (!vegetableInternalResponse.ok) {
    throw new Error(`文档加载失败 (/vegetable-internal-pairings-direct-links.md, ${vegetableInternalResponse.status})`);
  }
  if (!lowFrequencyResponse.ok) {
    throw new Error(
      `文档加载失败 (/low-frequency-ingredient-pairings-supplement-links.md, ${lowFrequencyResponse.status})`
    );
  }
  if (!babyCabbageBokChoyResponse.ok) {
    throw new Error(
      `文档加载失败 (/baby-cabbage-bok-choy-pairings-supplement-links.md, ${babyCabbageBokChoyResponse.status})`
    );
  }
  if (!doupiFuzhuPingguSeafoodBilibiliResponse.ok) {
    throw new Error(
      `文档加载失败 (/doupi-fuzhu-pinggu-seafood-pairings-supplement-bilibili-links.md, ${doupiFuzhuPingguSeafoodBilibiliResponse.status})`
    );
  }
  directResponses.forEach((response, index) => {
    if (response.ok) return;
    const source = DIRECT_TUTORIAL_SOURCES[index];
    throw new Error(`文档加载失败 (${source.path}, ${response.status})`);
  });

  const [
    baseMarkdownText,
    vegetableInternalMarkdownText,
    lowFrequencyMarkdownText,
    babyCabbageBokChoyMarkdownText,
    doupiFuzhuPingguSeafoodBilibiliMarkdownText,
    ...directMarkdownTexts
  ] = await Promise.all([
    baseResponse.text(),
    vegetableInternalResponse.text(),
    lowFrequencyResponse.text(),
    babyCabbageBokChoyResponse.text(),
    doupiFuzhuPingguSeafoodBilibiliResponse.text(),
    ...directResponses.map((response) => response.text()),
  ]);
  const baseData = parseDishLinksMarkdown(baseMarkdownText);
  const vegetableInternalData = parseVegetableInternalPairingsMarkdown(vegetableInternalMarkdownText);
  const lowFrequencyData = parseLowFrequencySupplementMarkdown(lowFrequencyMarkdownText);
  const babyCabbageBokChoyData = parseLowFrequencySupplementMarkdown(babyCabbageBokChoyMarkdownText);
  const doupiFuzhuPingguSeafoodBilibiliData = parseLowFrequencySupplementMarkdown(
    doupiFuzhuPingguSeafoodBilibiliMarkdownText
  );
  const directData = directMarkdownTexts.map((markdownText, index) =>
    DIRECT_TUTORIAL_SOURCES[index].parser(markdownText)
  );
  const mergedData = mergeParsedStores([
    baseData,
    vegetableInternalData,
    lowFrequencyData,
    babyCabbageBokChoyData,
    doupiFuzhuPingguSeafoodBilibiliData,
    ...directData,
  ]);
  if (!Array.isArray(mergedData.items) || mergedData.items.length === 0) {
    throw new Error("文档格式错误：未解析到可用条目");
  }

  storeCache = {
    ...mergedData,
    loadedAt: new Date().toISOString(),
  };
  return storeCache;
}

function createResultCard(item) {
  const card = document.createElement("article");
  card.className = "recipe-card";

  const body = document.createElement("div");
  body.className = "recipe-body";

  const title = document.createElement("h3");
  title.className = "recipe-title";
  title.textContent = item.title || "做法笔记";
  body.appendChild(title);

  const meta = document.createElement("div");
  meta.className = "recipe-meta";
  const ingredientList = getResultItemIngredients(item).slice(0, 8);

  if (ingredientList.length > 0) {
    ingredientList.forEach((ingredient) => {
      meta.appendChild(createIngredientIconChip(ingredient));
    });
  } else {
    meta.appendChild(createChip("对应食材未标注"));
  }
  body.appendChild(meta);

  const link = document.createElement("a");
  link.className = "source-link";
  link.href = item.url;
  link.target = "_blank";
  link.rel = "noreferrer noopener";
  link.textContent = "去看详细做法";
  body.appendChild(link);

  card.appendChild(body);
  return card;
}

function getResultItemIngredients(item) {
  const ingredients = Array.isArray(item && item.ingredients)
    ? item.ingredients
    : Array.isArray(item && item.requiredIngredients)
      ? item.requiredIngredients
      : item && item._hitIngredients
        ? item._hitIngredients
        : [];

  return Array.from(
    new Set(
      ingredients
        .map((name) => String(name || "").trim())
        .filter((name) => name.length > 0)
    )
  );
}

function getResultFilterIngredients(items) {
  const ingredientsInResults = new Set();
  (Array.isArray(items) ? items : []).forEach((item) => {
    getResultItemIngredients(item).forEach((ingredient) => {
      ingredientsInResults.add(ingredient);
    });
  });

  return sortIngredientsForMatch(
    state.ingredients.filter((ingredient) => ingredientsInResults.has(ingredient))
  );
}

function renderResultFilterBar(items) {
  if (!ui.resultFilterBar) return;

  const filterIngredients = getResultFilterIngredients(items);
  const hasFilters = Array.isArray(items) && items.length > 0 && filterIngredients.length > 0;
  ui.resultFilterBar.innerHTML = "";
  ui.resultFilterBar.hidden = !hasFilters;

  if (!hasFilters) {
    state.resultFilterIngredient = ALL_RESULT_FILTER;
    return;
  }

  if (
    state.resultFilterIngredient !== ALL_RESULT_FILTER &&
    !filterIngredients.includes(state.resultFilterIngredient)
  ) {
    state.resultFilterIngredient = ALL_RESULT_FILTER;
  }

  [
    { key: ALL_RESULT_FILTER, label: "全部" },
    ...filterIngredients.map((ingredient) => ({ key: ingredient, label: ingredient })),
  ].forEach((filter) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "result-filter-btn";
    if (state.resultFilterIngredient === filter.key) {
      button.classList.add("is-active");
    }
    button.textContent = filter.label;
    button.setAttribute("aria-pressed", state.resultFilterIngredient === filter.key ? "true" : "false");
    button.addEventListener("click", () => {
      if (state.resultFilterIngredient === filter.key) return;
      state.resultFilterIngredient = filter.key;
      renderResults();
    });
    ui.resultFilterBar.appendChild(button);
  });
}

function createResultGroupSection(title, items, emptyText, countLabel) {
  const section = document.createElement("section");
  section.className = "result-group";

  const head = document.createElement("div");
  head.className = "result-group-head";

  const heading = document.createElement("h4");
  heading.className = "result-group-title";
  heading.textContent = title;
  head.appendChild(heading);

  const count = document.createElement("span");
  count.className = "result-group-count";
  count.textContent = countLabel;
  head.appendChild(count);

  section.appendChild(head);

  const grid = document.createElement("div");
  grid.className = "recipe-grid";

  if (items.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty";
    empty.textContent = emptyText;
    grid.appendChild(empty);
  } else {
    items.forEach((item) => {
      grid.appendChild(createResultCard(item));
    });
  }

  section.appendChild(grid);
  return section;
}

function renderResults() {
  if (!ui.xhsCollectionResults) return;

  const strictItems = Array.isArray(state.resultGroups.strict) ? state.resultGroups.strict : [];
  const relatedItems = Array.isArray(state.resultGroups.related) ? state.resultGroups.related : [];
  const items = [...strictItems, ...relatedItems];
  renderResultFilterBar(items);
  ui.xhsCollectionResults.innerHTML = "";

  if (items.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty";
    empty.textContent = "这组食材我暂时没找到合适做法，换个组合再试试。";
    ui.xhsCollectionResults.appendChild(empty);
    return;
  }

  const filterItems = (list) =>
    state.resultFilterIngredient === ALL_RESULT_FILTER
      ? list
      : list.filter((item) => getResultItemIngredients(item).includes(state.resultFilterIngredient));

  const filteredStrictItems = filterItems(strictItems);
  const filteredRelatedItems = filterItems(relatedItems);

  if (filteredStrictItems.length === 0 && filteredRelatedItems.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty";
    empty.textContent = "这个食材筛选下暂时没有做法，试试切换到其他食材。";
    ui.xhsCollectionResults.appendChild(empty);
    scheduleDesktopPanelHeightSync();
    return;
  }

  ui.xhsCollectionResults.appendChild(
    createResultGroupSection(
      "完全符合",
      filteredStrictItems,
      "这次还没有完全符合当前所选食材范围的菜品。",
      `${filteredStrictItems.length} 条`
    )
  );

  if (relatedItems.length > 0 || filteredRelatedItems.length > 0) {
    ui.xhsCollectionResults.appendChild(
      createResultGroupSection(
        "相关做法",
        filteredRelatedItems,
        "当前筛选下暂时没有更多相关做法。",
        `${filteredRelatedItems.length} 条`
      )
    );
  }

  scheduleDesktopPanelHeightSync();
}

async function generate() {
  if (state.isLoading) return;

  const hasPendingIngredientSelections = pendingIngredientSelectionPromises.size > 0;
  if (hasPendingIngredientSelections) {
    state.isLoading = true;
    updateGenerateButtonState();
    setStatus("正在读取刚刚选择的食材...");
    await waitForPendingIngredientSelections();
    state.isLoading = false;
    updateGenerateButtonState();
  }

  if (state.ingredients.length === 0) {
    setStatus("先选至少 1 样食材，我再开始帮你推荐。");
    return;
  }

  state.isLoading = true;
  render("ingredients");
  render("tools");
  setStatus("正在帮你找合适做法，请稍等一下...");

  let timeoutId;
  try {
    const controller = new AbortController();
    timeoutId = setTimeout(() => controller.abort(), 25_000);
    const storeData = await loadStore(controller.signal, { forceRefresh: true });
    const loadedAt = parseStoreLoadedTime(storeData);

    const matchResult = buildMatches(storeData);
    state.xhsItems = matchResult.items;
    state.resultGroups = {
      strict: matchResult.strictItems,
      related: matchResult.relatedItems,
    };
    state.resultFilterIngredient = ALL_RESULT_FILTER;

    const coverageHint = buildCoverageHint(storeData);
    if (matchResult.items.length > 0) {
      setStatus(
        `完全符合 ${matchResult.strictItems.length} 条，相关做法 ${matchResult.relatedItems.length} 条，共 ${matchResult.items.length} 条。`
      );
      state.xhsNotice = loadedAt
        ? `已经按你选的食材拆分出两组结果：先展示完全符合的菜品，再展示相关做法。数据来源：protein-vegetable-dish-links.md + vegetable-internal-pairings-direct-links.md + low-frequency-ingredient-pairings-supplement-links.md + baby-cabbage-bok-choy-pairings-supplement-links.md + doupi-fuzhu-pinggu-seafood-pairings-supplement-bilibili-links.md + 多份 *-direct-tutorial-links.md，读取时间：${loadedAt}。${coverageHint}`
        : `已经按你选的食材拆分出两组结果：先展示完全符合的菜品，再展示相关做法。数据来源：protein-vegetable-dish-links.md + vegetable-internal-pairings-direct-links.md + low-frequency-ingredient-pairings-supplement-links.md + baby-cabbage-bok-choy-pairings-supplement-links.md + doupi-fuzhu-pinggu-seafood-pairings-supplement-bilibili-links.md + 多份 *-direct-tutorial-links.md。${coverageHint}`;
    } else {
      setStatus("这次没找到相关做法，试试减少、补充或更换 1 样食材。");
      state.xhsNotice = loadedAt
        ? `暂时没找到可展示内容。文档读取时间：${loadedAt}。${coverageHint}`
        : `暂时没找到可展示内容。${coverageHint}`;
    }
  } catch (error) {
    state.xhsItems = [];
    state.resultGroups = { strict: [], related: [] };
    state.resultFilterIngredient = ALL_RESULT_FILTER;
    if (error && error.name === "AbortError") {
      setStatus("这次有点慢（超过 25 秒），再点一次试试。");
      state.xhsNotice = "这次加载超时了，暂时没拿到可展示结果。";
    } else {
      setStatus(`出了点小问题：${error.message || "未知错误"}`);
      state.xhsNotice = "文档读取出了点小问题，稍后再试。";
    }
  } finally {
    if (timeoutId) clearTimeout(timeoutId);
    state.isLoading = false;
    render("ingredients");
    render("tools");
    renderResults();
    refreshIngredientSuggestions();
  }
}

if (ui.ingredientClear) {
  ui.ingredientClear.addEventListener("click", () => {
    state.ingredients = [];
    render("ingredients");
    refreshIngredientSuggestions();
  });
}

if (ui.toolClear) {
  ui.toolClear.addEventListener("click", () => {
    state.tools = [];
    render("tools");
  });
}

if (ui.generateBtn) {
  ui.generateBtn.addEventListener("click", generate);
}

render("ingredients");
render("tools");
renderResults();
refreshIngredientSuggestions();
setStatus("先选食材，再点按钮，我来帮你配菜单。");
syncDesktopPanelHeight(true);
