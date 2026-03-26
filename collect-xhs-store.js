const fs = require("fs");
const path = require("path");
const vm = require("vm");

const REQUEST_TIMEOUT_MS = 12_000;
const MAX_SCAN_COUNT = 260;
const MAX_QUEUE_COUNT = 360;
const MAX_PROFILE_EXPAND = 45;
const MAX_KEYWORD_SEED = 36;
const MAX_RUN_MS = 8 * 60 * 1000;
const outputPath = path.resolve(__dirname, "xhs-ingredient-store.json");

const INGREDIENTS = [
  "鸡蛋",
  "番茄",
  "土豆",
  "洋葱",
  "胡萝卜",
  "青椒",
  "黄瓜",
  "生菜",
  "面条",
  "米饭",
  "鸡胸肉",
  "猪肉",
  "牛肉",
  "虾仁",
  "豆腐",
  "香菇",
  "葱",
  "姜",
  "蒜",
  "酱油",
  "盐",
  "糖",
  "食用油",
  "黑胡椒",
];

const INGREDIENT_ALIASES = {
  鸡蛋: ["鸡蛋", "蛋液", "鸡蛋液"],
  番茄: ["番茄", "西红柿"],
  土豆: ["土豆", "马铃薯"],
  洋葱: ["洋葱", "圆葱"],
  胡萝卜: ["胡萝卜"],
  青椒: ["青椒", "彩椒", "尖椒"],
  黄瓜: ["黄瓜"],
  生菜: ["生菜", "油麦菜", "罗马生菜"],
  面条: ["面条", "挂面", "拉面", "乌冬", "意面"],
  米饭: ["米饭", "白米饭", "盖饭", "焖饭"],
  鸡胸肉: ["鸡胸肉", "鸡胸", "鸡排", "鸡柳"],
  猪肉: ["猪肉", "五花肉", "梅花肉", "里脊", "排骨", "肉末"],
  牛肉: ["牛肉", "肥牛", "牛排", "牛腩"],
  虾仁: ["虾仁", "鲜虾", "大虾"],
  豆腐: ["豆腐", "嫩豆腐", "老豆腐"],
  香菇: ["香菇", "蘑菇", "菌菇"],
  葱: ["葱", "大葱", "小葱", "葱花"],
  姜: ["姜", "生姜"],
  蒜: ["蒜", "大蒜", "蒜末", "蒜瓣"],
  酱油: ["酱油", "生抽", "老抽"],
  盐: ["盐", "食盐"],
  糖: ["糖", "白糖", "冰糖"],
  食用油: ["食用油", "菜籽油", "花生油", "橄榄油"],
  黑胡椒: ["黑胡椒", "黑椒", "胡椒粉"],
};

const TOOL_KEYWORDS = {
  炒锅: ["炒锅", "下锅", "翻炒", "爆炒", "热锅"],
  汤锅: ["汤锅", "煮", "炖", "焖", "汤"],
  平底锅: ["平底锅", "煎"],
  电饭煲: ["电饭煲"],
  烤箱: ["烤箱", "烘烤", "烤制"],
  空气炸锅: ["空气炸锅"],
  蒸锅: ["蒸锅", "蒸"],
  微波炉: ["微波炉"],
};

const FOOD_HINTS = [
  "做法",
  "教程",
  "食谱",
  "步骤",
  "美食",
  "下饭",
  "家常菜",
  "菜谱",
  "食材",
  "厨房",
  "料理",
  "开饭",
  "烘焙",
  "蛋糕",
  "饼干",
  "沙拉",
  "凉拌",
  "炒饭",
  "炒面",
  "煮面",
  "炖汤",
  "蒸菜",
  "煎蛋",
  "烤箱",
  "空气炸锅",
  "拌粉",
  "卤",
  "酱",
];

const NON_FOOD_HINTS = [
  "旅游",
  "攻略",
  "穿搭",
  "景点",
  "酒店",
  "机票",
  "拍照",
  "壁纸",
  "头像",
  "职场",
  "英语",
  "留学",
  "面试",
  "考试",
  "护肤",
  "美妆",
  "美甲",
  "健身",
  "萌娃",
  "猫咪",
  "狗狗",
  "语录",
  "手账",
  "手工",
  "毕业",
  "考研",
];

const DIRECT_SEEDS = [
  "https://www.xiaohongshu.com/explore/6985b47c0000000015020a7b?xsec_token=AB5JYN66VKalUuYUhWfjWW7XwV3-x_HKbMvwUpYSr0G3s=&xsec_source=pc_search",
  "https://www.xiaohongshu.com/explore/64179b6600000000130105ef",
  "https://www.xiaohongshu.com/explore/64898520000000001300040b",
  "https://www.xiaohongshu.com/explore/64ca1238000000001700ec13",
  "https://www.xiaohongshu.com/explore/63e9fd3e00000000130068ef",
  "https://www.xiaohongshu.com/explore/64893ddc0000000027011a8b",
  "https://www.xiaohongshu.com/explore/61669d950000000001026d34",
  "https://www.xiaohongshu.com/explore/647c83a5000000001303e38a",
  "https://www.xiaohongshu.com/explore/64c77a300000000010033ee9",
  "https://www.xiaohongshu.com/explore/646f23930000000014027cb0",
  "https://www.xiaohongshu.com/explore/65993c9d000000001d02a587",
  "https://www.xiaohongshu.com/explore/68ecbf8b0000000007038d5e",
  "https://www.xiaohongshu.com/explore/63f72b52000000001303dc19",
  "https://www.xiaohongshu.com/explore/6458b3ad000000000800d8a4",
  "https://www.xiaohongshu.com/explore/64452d3e00000000130137fb",
  "https://www.xiaohongshu.com/explore/63f0d8cb00000000130316d3",
  "https://www.xiaohongshu.com/explore/63e606060000000013010641",
  "https://www.xiaohongshu.com/explore/63da1cc7000000000200324c",
  "https://www.xiaohongshu.com/explore/691adf8d0000000005000404",
  "https://www.xiaohongshu.com/explore/63e2127d0000000008024941",
  "https://www.xiaohongshu.com/explore/669f913d0000000003026401",
];

for (const key of ["HTTP_PROXY", "HTTPS_PROXY", "ALL_PROXY", "GIT_HTTP_PROXY", "GIT_HTTPS_PROXY"]) {
  if (process.env[key]) process.env[key] = "";
}

function normalizeUrl(url) {
  return String(url || "").replace(/&amp;/g, "&").trim();
}

function toExploreId(url) {
  const match = String(url || "").match(/\/explore\/([0-9a-zA-Z]{24,})/);
  return match ? match[1] : "";
}

function toCanonicalExploreUrl(url) {
  const id = toExploreId(url);
  return id ? `https://www.xiaohongshu.com/explore/${id}` : "";
}

function extractLinksFromHtml(html) {
  const text = String(html || "");
  const map = new Map();

  for (const match of text.matchAll(/https?:\/\/www\.xiaohongshu\.com\/explore\/[0-9a-zA-Z]{24,}(?:\?[^"'<>\\\s]*)?/g)) {
    const normalized = normalizeUrl(match[0]);
    const id = toExploreId(normalized);
    if (!id) continue;
    if (!map.has(id) || normalized.includes("xsec_token=")) map.set(id, normalized);
  }

  for (const match of text.matchAll(/\/explore\/[0-9a-zA-Z]{24,}(?:\?[^"'<>\\\s]*)?/g)) {
    const normalized = normalizeUrl(`https://www.xiaohongshu.com${match[0]}`);
    const id = toExploreId(normalized);
    if (!id) continue;
    if (!map.has(id) || normalized.includes("xsec_token=")) map.set(id, normalized);
  }

  for (const match of text.matchAll(/[0-9a-f]{24}/g)) {
    const id = match[0];
    const from = Math.max(0, (match.index || 0) - 24);
    const to = Math.min(text.length, (match.index || 0) + 64);
    const context = text.slice(from, to);
    if (!/note|explore|xsec|source|feed|id/i.test(context)) continue;
    if (!map.has(id)) map.set(id, `https://www.xiaohongshu.com/explore/${id}`);
  }

  return [...map.values()];
}

function extractProfileLinks(html) {
  const text = String(html || "");
  const set = new Set();
  for (const match of text.matchAll(/\/user\/profile\/[0-9a-zA-Z]{8,}(?:\?[^"'<>\\\s]*)?/g)) {
    set.add(normalizeUrl(`https://www.xiaohongshu.com${match[0]}`));
  }
  return [...set];
}

function extractMeta(html, name) {
  const regex = new RegExp(`<meta[^>]+name=["']${name}["'][^>]+content=["']([^"']+)["']`, "i");
  const match = String(html || "").match(regex);
  return match ? match[1].trim() : "";
}

function parseInitialState(html) {
  const match = String(html || "").match(/window\.__INITIAL_STATE__=([\s\S]*?)<\/script>/);
  if (!match) return null;
  const raw = String(match[1] || "").trim().replace(/;\s*$/, "");
  if (!raw) return null;
  try {
    return vm.runInNewContext(`(${raw})`, Object.create(null), { timeout: 500 });
  } catch {
    return null;
  }
}

function extractNoteMetaFromState(state, noteId) {
  const map = state && state.note && state.note.noteDetailMap;
  if (!map || typeof map !== "object") return null;

  let note = map[noteId] && map[noteId].note ? map[noteId].note : null;
  if (!note) {
    const firstKey = Object.keys(map)[0];
    if (firstKey && map[firstKey] && map[firstKey].note) note = map[firstKey].note;
  }
  if (!note) return null;

  const tagNames = Array.isArray(note.tagList)
    ? note.tagList.map((tag) => (tag && tag.name ? String(tag.name) : "")).filter(Boolean)
    : [];

  return {
    title: String(note.title || "").trim(),
    desc: String(note.desc || "").trim(),
    tagsText: tagNames.join(" "),
  };
}

function isNotFoundPage(html, title) {
  const text = `${html || ""} ${title || ""}`;
  return /页面不见了|访问的页面不见了|page not found/i.test(text);
}

function hasFoodHint(corpus) {
  return FOOD_HINTS.some((hint) => corpus.includes(hint));
}

function detectIngredientTags(corpus) {
  const tags = new Set();
  for (const ingredient of INGREDIENTS) {
    const aliases = INGREDIENT_ALIASES[ingredient] || [ingredient];
    if (aliases.some((alias) => corpus.includes(alias))) tags.add(ingredient);
  }
  return [...tags];
}

function detectTools(corpus) {
  const tags = [];
  for (const [tool, words] of Object.entries(TOOL_KEYWORDS)) {
    if (words.some((word) => corpus.includes(word))) tags.push(tool);
  }
  return tags;
}

function isLikelyFoodPost(corpus, ingredientTags) {
  if (ingredientTags.length === 0) return false;

  const hasFood = hasFoodHint(corpus) || /美食|做法|食谱|菜谱|烘焙|甜品|厨房|料理|下饭|开饭|家常菜/.test(corpus);
  const hasCookIntent =
    /做法|教程|食谱|菜谱|下饭|拌饭|拌面|炒|炖|煮|蒸|煎|烤|卤|米线|面|饭|汤|鸡翅|肉丝|红烧|凉拌|早餐|午餐|晚餐|空气炸锅|烤箱/.test(
      corpus
    );
  if (!hasCookIntent) return false;

  if (!hasFood) {
    const hasNonFood = NON_FOOD_HINTS.some((hint) => corpus.includes(hint));
    if (hasNonFood) return false;
    const weakOnly = ingredientTags.every((item) => ["盐", "糖", "葱", "姜", "蒜"].includes(item));
    if (weakOnly) return false;
  }

  if (ingredientTags.length === 1 && (ingredientTags[0] === "糖" || ingredientTags[0] === "盐")) {
    return hasFood;
  }

  return true;
}

function toRank(item) {
  return item.ingredientTags.length * 10 + item.toolsTags.length * 2 + Math.min(4, item.description.length > 0 ? 1 : 0);
}

async function fetchHtml(url) {
  const response = await fetch(url, {
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    headers: {
      "user-agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36",
      accept: "text/html,application/xhtml+xml",
    },
    redirect: "follow",
  });

  return {
    status: response.status,
    html: await response.text(),
  };
}

function addQueue(queue, seen, url) {
  if (queue.length >= MAX_QUEUE_COUNT) return;
  const id = toExploreId(url);
  if (!id || seen.has(id)) return;
  queue.push(normalizeUrl(url));
}

async function collect() {
  const startedAt = Date.now();
  const seenIds = new Set();
  const queue = [];
  const itemsById = new Map();
  let scanned = 0;
  let skippedNotFound = 0;
  let failed = 0;
  let foodMatches = 0;

  // Always prioritize explicit direct-note seeds provided by us/user.
  DIRECT_SEEDS.forEach((link) => addQueue(queue, seenIds, link));

  try {
    const home = await fetchHtml("https://www.xiaohongshu.com");
    const homeLinks = extractLinksFromHtml(home.html);
    homeLinks.forEach((link) => addQueue(queue, seenIds, link));
    console.log(`homepage links: ${homeLinks.length}`);

    const profileLinks = extractProfileLinks(home.html).slice(0, MAX_PROFILE_EXPAND);
    let profileFetched = 0;
    for (const profileUrl of profileLinks) {
      if (Date.now() - startedAt > MAX_RUN_MS) break;
      try {
        const profile = await fetchHtml(profileUrl);
        const profileExploreLinks = extractLinksFromHtml(profile.html);
        profileExploreLinks.forEach((link) => addQueue(queue, seenIds, link));
        profileFetched += 1;
      } catch {
        // keep running
      }
    }
    console.log(`profile expanded: ${profileFetched}/${profileLinks.length}`);

    const keywordTerms = [];
    INGREDIENTS.forEach((ingredient) => {
      keywordTerms.push(ingredient);
      keywordTerms.push(`${ingredient} 做法`);
    });
    const uniqueTerms = [...new Set(keywordTerms)].slice(0, MAX_KEYWORD_SEED);
    let keywordFetched = 0;
    for (const term of uniqueTerms) {
      if (Date.now() - startedAt > MAX_RUN_MS) break;
      try {
        const queryUrl = `https://www.xiaohongshu.com/explore?keyword=${encodeURIComponent(term)}`;
        const page = await fetchHtml(queryUrl);
        const links = extractLinksFromHtml(page.html);
        links.forEach((link) => addQueue(queue, seenIds, link));
        keywordFetched += 1;
      } catch {
        // keep running
      }
    }
    console.log(`keyword expanded: ${keywordFetched}/${uniqueTerms.length}`);
  } catch (error) {
    console.log(`seed fetch failed: ${error.message}`);
    for (const cachedFile of ["xhs-home-latest.html", "xhs-home.html"]) {
      const full = path.resolve(__dirname, cachedFile);
      if (!fs.existsSync(full)) continue;
      const html = fs.readFileSync(full, "utf8");
      const cachedLinks = extractLinksFromHtml(html);
      cachedLinks.forEach((link) => addQueue(queue, seenIds, link));
      console.log(`cached links (${cachedFile}): ${cachedLinks.length}`);
      break;
    }
  }

  while (queue.length > 0 && scanned < MAX_SCAN_COUNT && Date.now() - startedAt < MAX_RUN_MS) {
    const sourceUrl = queue.shift();
    const noteId = toExploreId(sourceUrl);
    if (!noteId || seenIds.has(noteId)) continue;

    seenIds.add(noteId);
    scanned += 1;

    try {
      const { status, html } = await fetchHtml(sourceUrl);
      const fallbackTitleMatch = String(html).match(/<title>(.*?)<\/title>/i);
      const fallbackTitle = fallbackTitleMatch ? fallbackTitleMatch[1].replace(/\s+/g, " ").trim() : "";
      const stateData = parseInitialState(html);
      const noteMeta = extractNoteMetaFromState(stateData, noteId);
      const title = noteMeta && noteMeta.title ? noteMeta.title : fallbackTitle;

      if (status >= 400 || isNotFoundPage(html, title)) {
        skippedNotFound += 1;
        continue;
      }

      const discovered = extractLinksFromHtml(html);
      discovered.forEach((link) => addQueue(queue, seenIds, link));

      const description = noteMeta && noteMeta.desc ? noteMeta.desc : extractMeta(html, "description");
      const tagsText = noteMeta && noteMeta.tagsText ? noteMeta.tagsText : "";
      const corpus = `${title}\n${description}\n${tagsText}`;
      const ingredientTags = detectIngredientTags(corpus);

      if (!isLikelyFoodPost(corpus, ingredientTags)) continue;

      foodMatches += 1;
      const item = {
        id: noteId,
        title: title || "小红书做法笔记",
        description: description || "",
        xhsUrl: toCanonicalExploreUrl(sourceUrl),
        sourceUrl: normalizeUrl(sourceUrl),
        ingredientTags,
        toolsTags: detectTools(corpus),
        collectedAt: new Date().toISOString(),
      };

      const existing = itemsById.get(noteId);
      if (!existing || toRank(item) > toRank(existing)) {
        itemsById.set(noteId, item);
      }

      console.log(`[${scanned}] hit ${noteId} => ${ingredientTags.join(",")}`);
    } catch (error) {
      failed += 1;
      console.log(`[${scanned}] fail ${noteId}: ${error.message}`);
    }
  }

  const items = [...itemsById.values()].sort((a, b) => toRank(b) - toRank(a));
  const coverage = {};
  INGREDIENTS.forEach((ingredient) => {
    coverage[ingredient] = 0;
  });
  items.forEach((item) => {
    item.ingredientTags.forEach((ingredient) => {
      if (coverage[ingredient] !== undefined) coverage[ingredient] += 1;
    });
  });

  return {
    generatedAt: new Date().toISOString(),
    generatedBy: "collect-xhs-store.js",
    source: "xiaohongshu explore direct links",
    elapsedMs: Date.now() - startedAt,
    scanStats: {
      scanned,
      queuedRemainder: queue.length,
      failed,
      skippedNotFound,
      foodMatches,
    },
    ingredients: INGREDIENTS,
    coverage,
    itemCount: items.length,
    items,
  };
}

async function main() {
  const payload = await collect();
  fs.writeFileSync(outputPath, JSON.stringify(payload, null, 2), "utf8");
  console.log(`Saved: ${outputPath}`);
  console.log(`Direct explore items: ${payload.itemCount}`);
  const covered = Object.values(payload.coverage).filter((count) => count > 0).length;
  console.log(`Ingredients covered: ${covered}/${INGREDIENTS.length}`);
}

main().catch((error) => {
  console.error("collect-xhs-store failed:", error);
  process.exit(1);
});
