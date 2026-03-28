const http = require("http");
const fs = require("fs");
const path = require("path");
const os = require("os");

const host = process.env.HOST || "0.0.0.0";
const port = Number(process.env.PORT || process.argv[2] || 5180);
const rootDir = __dirname;

const MEAL_DB_BASE = "https://www.themealdb.com/api/json/v1/1";
const REQUEST_TIMEOUT_MS = 10000;

const ingredientAlias = {
  鸡蛋: "egg",
  番茄: "tomato",
  土豆: "potato",
  洋葱: "onion",
  胡萝卜: "carrot",
  青椒: "bell pepper",
  黄瓜: "cucumber",
  生菜: "lettuce",
  面条: "noodles",
  米饭: "rice",
  鸡胸肉: "chicken",
  猪肉: "pork",
  牛肉: "beef",
  虾仁: "shrimp",
  豆腐: "tofu",
  香菇: "mushroom",
  葱: "spring onion",
  姜: "ginger",
  蒜: "garlic",
  酱油: "soy sauce",
  盐: "salt",
  糖: "sugar",
  食用油: "oil",
  黑胡椒: "pepper",
};

const XHS_COMBO_LIBRARY = [
  { title: "番茄炒蛋", query: "番茄炒蛋 家常 做法", ingredients: ["鸡蛋", "番茄"], tools: ["炒锅"], description: "经典快手菜，酸甜下饭，适合新手。" },
  { title: "番茄鸡蛋汤", query: "番茄鸡蛋汤 做法", ingredients: ["鸡蛋", "番茄"], tools: ["汤锅"], description: "番茄煮出汤色后淋蛋花，口味清爽。" },
  { title: "番茄鸡蛋面", query: "番茄鸡蛋面 一锅 做法", ingredients: ["鸡蛋", "番茄", "面条"], tools: ["汤锅"], description: "一锅搞定主食，工作日晚餐友好。" },
  { title: "蛋炒饭", query: "蛋炒饭 家常 做法", ingredients: ["鸡蛋", "米饭"], tools: ["炒锅"], description: "剩饭利用率高，10 分钟可完成。" },
  { title: "虾仁滑蛋", query: "虾仁滑蛋 做法", ingredients: ["虾仁", "鸡蛋"], tools: ["炒锅"], description: "嫩滑口感，适合配米饭。" },
  { title: "虾仁蛋炒饭", query: "虾仁蛋炒饭 做法", ingredients: ["虾仁", "鸡蛋", "米饭"], tools: ["炒锅"], description: "蛋香和虾仁香结合，常见便当选择。" },
  { title: "青椒土豆丝", query: "青椒土豆丝 家常 做法", ingredients: ["青椒", "土豆"], tools: ["炒锅"], description: "基础家常菜，脆爽口感明显。" },
  { title: "土豆洋葱饼", query: "土豆洋葱饼 鸡蛋 做法", ingredients: ["土豆", "洋葱", "鸡蛋"], tools: ["平底锅"], description: "外脆内软，早餐和加餐都适合。" },
  { title: "土豆炖牛肉", query: "土豆炖牛肉 家常 做法", ingredients: ["土豆", "牛肉", "洋葱"], tools: ["汤锅"], description: "炖煮型硬菜，适合周末备餐。" },
  { title: "洋葱炒牛肉", query: "洋葱炒牛肉 快手 做法", ingredients: ["洋葱", "牛肉"], tools: ["炒锅"], description: "黑椒或酱油调味都常见，出锅速度快。" },
  { title: "黑胡椒牛肉饭", query: "黑胡椒牛肉饭 洋葱 做法", ingredients: ["牛肉", "洋葱", "米饭", "黑胡椒"], tools: ["炒锅"], description: "偏重口，适合盖饭场景。" },
  { title: "青椒肉丝", query: "青椒肉丝 家常 做法", ingredients: ["青椒", "猪肉"], tools: ["炒锅"], description: "常见下饭菜，调味路径稳定。" },
  { title: "香菇鸡胸肉", query: "香菇鸡胸肉 家常 做法", ingredients: ["香菇", "鸡胸肉"], tools: ["炒锅"], description: "蛋白质友好搭配，适合减脂餐。" },
  { title: "青椒鸡胸肉", query: "青椒鸡胸肉 快手 做法", ingredients: ["青椒", "鸡胸肉"], tools: ["炒锅"], description: "偏清爽，适合午晚餐。" },
  { title: "番茄牛肉面", query: "番茄牛肉面 家常 做法", ingredients: ["番茄", "牛肉", "面条"], tools: ["汤锅"], description: "汤面方向，饱腹感较强。" },
  { title: "番茄豆腐汤", query: "番茄豆腐汤 做法", ingredients: ["番茄", "豆腐"], tools: ["汤锅"], description: "口味清淡，适合搭配主食。" },
  { title: "豆腐鸡蛋羹", query: "豆腐鸡蛋羹 做法", ingredients: ["豆腐", "鸡蛋"], tools: ["蒸锅"], description: "口感嫩，蒸制为主。" },
  { title: "香菇豆腐煲", query: "香菇豆腐煲 家常 做法", ingredients: ["香菇", "豆腐"], tools: ["汤锅"], description: "偏炖煮，味道层次更丰富。" },
  { title: "黄瓜炒蛋", query: "黄瓜炒蛋 做法", ingredients: ["黄瓜", "鸡蛋"], tools: ["炒锅"], description: "轻口味家常菜，食材门槛低。" },
  { title: "凉拌黄瓜", query: "凉拌黄瓜 蒜末 做法", ingredients: ["黄瓜", "蒜"], tools: ["刀", "砧板"], description: "冷菜方向，准备时间短。" },
  { title: "洋葱鸡蛋炒饭", query: "洋葱鸡蛋炒饭 做法", ingredients: ["洋葱", "鸡蛋", "米饭"], tools: ["炒锅"], description: "米饭二次加工里最稳定的做法之一。" },
  { title: "番茄虾仁汤", query: "番茄虾仁汤 做法", ingredients: ["番茄", "虾仁"], tools: ["汤锅"], description: "酸鲜口，适合配米饭或面条。" },
  { title: "葱姜鸡胸肉", query: "葱姜鸡胸肉 家常 做法", ingredients: ["葱", "姜", "鸡胸肉"], tools: ["炒锅"], description: "更偏中式口味，处理鸡腥味更友好。" },
  { title: "洋葱猪肉盖饭", query: "洋葱猪肉盖饭 做法", ingredients: ["洋葱", "猪肉", "米饭"], tools: ["炒锅"], description: "甜咸口路线，适合一人食。" },
];

const toolRules = [
  {
    label: "烤制",
    patterns: [/oven/i, /\bbake\b/i, /\broast\b/i, /\bgrill\b/i],
    alternatives: ["烤箱", "空气炸锅"],
  },
  {
    label: "煎炒",
    patterns: [/\bfry\b/i, /stir[- ]?fry/i, /\bsaute\b/i, /\bskillet\b/i, /\bpan\b/i],
    alternatives: ["炒锅", "平底锅"],
  },
  {
    label: "炖煮",
    patterns: [/\bboil\b/i, /\bsimmer\b/i, /\bstew\b/i, /\bpot\b/i],
    alternatives: ["汤锅", "炒锅"],
  },
  {
    label: "蒸制",
    patterns: [/\bsteam\b/i],
    alternatives: ["蒸锅"],
  },
  {
    label: "微波",
    patterns: [/\bmicrowave\b/i],
    alternatives: ["微波炉"],
  },
  {
    label: "搅拌",
    patterns: [/\bblend\b/i, /\bpuree\b/i],
    alternatives: ["搅拌机"],
  },
];

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
};

function normalizeText(text) {
  return String(text || "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ");
}

function buildXhsSearchUrl(keyword) {
  const safe = String(keyword || "").trim();
  return `https://www.xiaohongshu.com/search_result?keyword=${encodeURIComponent(safe)}`;
}

function toNormalizedIngredient(value) {
  const mapped = ingredientAlias[value] || value;
  return normalizeText(mapped);
}

function detectXhsSecurityHint(html) {
  const text = String(html || "").toLowerCase();
  if (text.includes("captcha") || text.includes("security") || text.includes("安全")) {
    return "小红书搜索页存在安全校验，已回退为关键词直达链接。";
  }
  return "";
}

function computeXhsComboScore(entry, selectedIngredientSet, selectedToolSet) {
  const matchedIngredients = entry.ingredients.filter((item) =>
    selectedIngredientSet.has(toNormalizedIngredient(item))
  );
  const missingIngredients = entry.ingredients.filter(
    (item) => !selectedIngredientSet.has(toNormalizedIngredient(item))
  );
  const requiredTools = Array.isArray(entry.tools) ? entry.tools : [];
  const missingTools = requiredTools.filter((tool) => !selectedToolSet.has(tool));
  const matchedToolCount = requiredTools.length - missingTools.length;
  const scoreRaw = matchedIngredients.length * 34 - missingIngredients.length * 9 + matchedToolCount * 8;
  const score = Math.max(1, Math.min(99, scoreRaw + 28));

  return {
    score,
    matchedIngredients,
    missingIngredients,
    missingTools,
  };
}

function buildGenericFallbackXhsItems(selectedIngredients) {
  const baseKeywords = selectedIngredients.slice(0, 6);
  const keywordText = baseKeywords.join(" ");
  if (!keywordText) return [];
  const fallbacks = [
    `${keywordText} 家常菜 做法`,
    `${keywordText} 快手菜 做法`,
    `${keywordText} 一锅出 做法`,
    `${keywordText} 下饭菜 做法`,
  ];
  return fallbacks.map((query, index) => ({
    id: `xhs-fallback-${index + 1}`,
    title: `基于「${keywordText}」的小红书做法检索 ${index + 1}`,
    description: "该结果为关键词直达检索，请在小红书内按点赞/最新进一步筛选。",
    source: "小红书搜索结果页",
    xhsSearchUrl: buildXhsSearchUrl(query),
    score: Math.max(55 - index * 6, 25),
    hitIngredients: baseKeywords,
    missingIngredients: [],
    missingTools: [],
  }));
}

async function collectXhsComboData(selectedIngredients, selectedTools) {
  const probeKeyword = `${selectedIngredients.slice(0, 4).join(" ")} 做法`;
  const probeUrl = buildXhsSearchUrl(probeKeyword || "家常菜 做法");
  let notice = "已根据你选择的食材/厨具整理小红书做法关键词直达链接。";

  try {
    const probeResp = await fetch(probeUrl, {
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
    const probeHtml = await probeResp.text();
    if (!probeResp.ok) {
      notice = `小红书搜索页访问异常（${probeResp.status}），已回退为关键词直达链接。`;
    } else {
      const securityHint = detectXhsSecurityHint(probeHtml);
      if (securityHint) notice = securityHint;
    }
  } catch {
    notice = "小红书搜索探测超时，已回退为关键词直达链接。";
  }

  const selectedIngredientSet = new Set(
    selectedIngredients.map((item) => toNormalizedIngredient(item))
  );
  const selectedToolSet = new Set(selectedTools);
  const scoredItems = XHS_COMBO_LIBRARY.map((entry, index) => {
    const scoreInfo = computeXhsComboScore(entry, selectedIngredientSet, selectedToolSet);
    return {
      id: `xhs-${index + 1}`,
      title: entry.title,
      description: entry.description,
      source: "小红书搜索结果页",
      xhsSearchUrl: buildXhsSearchUrl(entry.query),
      score: scoreInfo.score,
      hitIngredients: scoreInfo.matchedIngredients,
      missingIngredients: scoreInfo.missingIngredients,
      missingTools: scoreInfo.missingTools,
    };
  })
    .filter((item) => item.hitIngredients.length > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 12);

  const items =
    scoredItems.length > 0 ? scoredItems : buildGenericFallbackXhsItems(selectedIngredients);
  if (items.length === 0) {
    notice = "请先选择至少 1 个食材，再点击生成小红书做法。";
  }

  return {
    notice,
    items,
  };
}

function toStringArray(value) {
  if (!Array.isArray(value)) return [];
  return value
    .map((item) => String(item || "").trim())
    .filter((item) => item.length > 0)
    .slice(0, 30);
}

function resolvePath(urlPath) {
  const safePath = decodeURIComponent(urlPath.split("?")[0]).replace(/^\/+/, "");
  const target = safePath === "" ? "index.html" : safePath;
  const filePath = path.resolve(rootDir, target);
  if (!filePath.startsWith(rootDir)) return null;
  return filePath;
}

function sendJson(res, statusCode, payload) {
  const data = JSON.stringify(payload);
  res.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Content-Length": Buffer.byteLength(data),
  });
  res.end(data);
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    const maxBytes = 1024 * 1024;

    req.on("data", (chunk) => {
      total += chunk.length;
      if (total > maxBytes) {
        reject(new Error("请求体过大"));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });

    req.on("end", () => {
      try {
        const raw = Buffer.concat(chunks).toString("utf8");
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        reject(new Error("请求体不是有效 JSON"));
      }
    });

    req.on("error", (err) => reject(err));
  });
}

async function fetchJson(url) {
  const response = await fetch(url, {
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });
  if (!response.ok) {
    throw new Error(`网络请求失败: ${response.status}`);
  }
  return response.json();
}

function parseIngredients(meal) {
  const values = [];
  for (let i = 1; i <= 20; i += 1) {
    const raw = String(meal[`strIngredient${i}`] || "").trim();
    if (raw) values.push(raw);
  }
  return values;
}

function splitSteps(text) {
  const normalized = String(text || "").replace(/\r/g, "\n").trim();
  if (!normalized) return [];
  const byLine = normalized.split(/\n+/).flatMap((line) => line.split(/(?<=[.!?])\s+/));
  return byLine
    .map((item) => item.replace(/^\d+[\.\)]\s*/, "").trim())
    .filter((item) => item.length > 0)
    .slice(0, 8);
}

function evaluateTools(instructionText, selectedTools) {
  const text = String(instructionText || "");
  const selected = new Set(selectedTools);
  const required = [];
  const missing = [];

  toolRules.forEach((rule) => {
    const hit = rule.patterns.some((pattern) => pattern.test(text));
    if (!hit) return;
    required.push(...rule.alternatives);
    const hasOne = rule.alternatives.some((tool) => selected.has(tool));
    if (!hasOne) {
      missing.push(`${rule.label}需要：${rule.alternatives.join("/")}`);
    }
  });

  return {
    requiredTools: Array.from(new Set(required)),
    missingTools: missing,
  };
}

function matchRecipeIngredients(recipeIngredients, selectedKeywords) {
  const keywordList = Array.from(selectedKeywords);
  const matched = [];
  const missing = [];

  recipeIngredients.forEach((ingredient) => {
    const normalizedIngredient = normalizeText(ingredient);
    const hasMatch = keywordList.some((keyword) => {
      return normalizedIngredient.includes(keyword) || keyword.includes(normalizedIngredient);
    });

    if (hasMatch) {
      matched.push(ingredient);
    } else {
      missing.push(ingredient);
    }
  });

  return { matched, missing };
}

function computeScore(matchedCount, selectedCount, missingToolCount, missingIngredientCount) {
  const ingredientHitRate = matchedCount / Math.max(1, selectedCount);
  const ingredientPenalty = Math.min(0.5, missingIngredientCount * 0.04);
  const toolPenalty = Math.min(0.4, missingToolCount * 0.2);
  const raw = 0.9 * ingredientHitRate + 0.5 - ingredientPenalty - toolPenalty;
  return Math.max(1, Math.min(99, Math.round(raw * 100)));
}

async function searchCandidatesByIngredients(ingredients) {
  const normalizedKeywords = Array.from(
    new Set(
      ingredients
        .map((item) => ingredientAlias[item] || item)
        .map((item) => normalizeText(item))
        .filter(Boolean)
    )
  ).slice(0, 6);

  const candidateMap = new Map();
  let failedKeywordCount = 0;

  const results = await Promise.allSettled(
    normalizedKeywords.map(async (keyword) => {
      const data = await fetchJson(`${MEAL_DB_BASE}/filter.php?i=${encodeURIComponent(keyword)}`);
      const meals = Array.isArray(data.meals) ? data.meals : [];
      meals.forEach((meal) => {
        const current = candidateMap.get(meal.idMeal) || {
          idMeal: meal.idMeal,
          strMeal: meal.strMeal,
          strMealThumb: meal.strMealThumb,
          hitKeywords: new Set(),
        };
        current.hitKeywords.add(keyword);
        candidateMap.set(meal.idMeal, current);
      });
    })
  );

  results.forEach((item) => {
    if (item.status === "rejected") failedKeywordCount += 1;
  });

  return {
    candidateMap,
    normalizedKeywords,
    failedKeywordCount,
  };
}

async function buildRecommendations(selectedIngredients, selectedTools) {
  const xhsCollection = await collectXhsComboData(selectedIngredients, selectedTools);
  const xhsCollected = xhsCollection.items;
  const xhsCollectionNotice = xhsCollection.notice;

  return {
    candidateCount: xhsCollected.length,
    failedKeywordCount: 0,
    xhsQueryUrl: buildXhsSearchUrl(`${selectedIngredients.slice(0, 6).join(" ")} 做法`),
    recipes: [],
    xhsCollected,
    xhsCollectionNotice,
  };
}

async function handleRecommend(req, res) {
  if (req.method !== "POST") {
    sendJson(res, 405, { error: "仅支持 POST" });
    return;
  }

  try {
    const body = await readJsonBody(req);
    const ingredients = toStringArray(body.ingredients);
    const tools = toStringArray(body.tools);

    if (ingredients.length === 0) {
      sendJson(res, 200, {
        candidateCount: 0,
        xhsQueryUrl: buildXhsSearchUrl("家常菜 做法"),
        recipes: [],
        xhsCollected: [],
        xhsCollectionNotice: "请先选择至少 1 个食材，再点击联网生成可做菜。",
      });
      return;
    }

    const result = await buildRecommendations(ingredients, tools);
    sendJson(res, 200, result);
  } catch (error) {
    const isBadRequest =
      error.message === "请求体不是有效 JSON" || error.message === "请求体过大";
    sendJson(res, isBadRequest ? 400 : 502, {
      error: "联网检索失败",
      detail: error.message,
      candidateCount: 0,
      recipes: [],
      xhsCollected: [],
      xhsCollectionNotice: "",
    });
  }
}

function serveStatic(req, res, pathname) {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("405 Method Not Allowed");
    return;
  }

  const filePath = resolvePath(pathname || "/");
  if (!filePath) {
    res.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("403 Forbidden");
    return;
  }

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("404 Not Found");
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const mime = mimeTypes[ext] || "application/octet-stream";
    res.writeHead(200, { "Content-Type": mime });
    res.end(req.method === "HEAD" ? "" : data);
  });
}

function getLanAddresses() {
  const interfaces = os.networkInterfaces();
  const addresses = [];

  Object.values(interfaces).forEach((list) => {
    (list || []).forEach((item) => {
      if (!item || item.family !== "IPv4" || item.internal) return;
      addresses.push(item.address);
    });
  });

  return Array.from(new Set(addresses));
}

const server = http.createServer(async (req, res) => {
  const baseHost = req.headers.host || `${host}:${port}`;
  const requestUrl = new URL(req.url || "/", `http://${baseHost}`);

  if (requestUrl.pathname === "/api/recommend") {
    await handleRecommend(req, res);
    return;
  }

  serveStatic(req, res, requestUrl.pathname);
});

server.listen(port, host, () => {
  console.log(`Local server running at http://127.0.0.1:${port}`);
  const lanAddresses = getLanAddresses();
  lanAddresses.forEach((address) => {
    console.log(`LAN access: http://${address}:${port}`);
  });
});
