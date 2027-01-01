import fs from "node:fs";
import path from "node:path";
import type { Plugin } from "vite";
import { CATEGORIES, TOOLS } from "./src/data/toolsList";
import { GUIDES, HOME_INTRO } from "./src/data/guides";
import { GUIDE_EXTRAS } from "./src/data/guideExtras";
import { HOME_DESCRIPTION, SITE_URL, toolPath, toolTitle, SITE_PAGES } from "./src/utils/routes";

const STATIC_PAGES = ["about.html", "contact.html", "terms.html", "privacy.html"];

// public/guide/<글 주소>/index.html 을 추가하면 사이트맵에 자동으로 들어갑니다.
const guidePaths = () =>
  fs
    .readdirSync(path.resolve("public/guide"), { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => `/guide/${d.name}/`)
    .sort();

const esc = (v: string) =>
  v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const list = (tag: "ol" | "ul", items: string[]) =>
  `<${tag} class="${tag === "ol" ? "list-decimal" : "list-disc"} pl-5">${items.map((i) => `<li>${esc(i)}</li>`).join("")}</${tag}>`;

const toolLinks = (ids = TOOLS.map((t) => t.id)) =>
  `<ul class="space-y-1">${TOOLS.filter((t) => ids.includes(t.id))
    .map((t) => `<li><a class="text-indigo-600" href="${toolPath(t.id)}">${esc(t.koreanName)}</a> - ${esc(t.description)}</li>`)
    .join("")}</ul>`;

const nav = `<nav aria-label="사이트 메뉴" class="flex flex-wrap gap-4">${SITE_PAGES.map((p) => `<a href="${p.href}">${p.label}</a>`).join("")}</nav>`;

const wrap = (body: string) =>
  `<header class="max-w-3xl mx-auto px-4 pt-4 flex flex-wrap justify-between gap-3"><a class="font-bold" href="/">OmniTools</a>${nav}</header>` +
  `<main class="max-w-3xl mx-auto px-4 py-6 space-y-4 text-sm leading-relaxed">${body}</main>` +
  `<footer class="max-w-3xl mx-auto px-4 pt-6 pb-24">${nav}</footer>`;

const homeBody = () =>
  wrap(
    `<h1 class="text-xl font-bold">${esc(HOME_INTRO.title)}</h1>` +
      HOME_INTRO.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("") +
      CATEGORIES.filter((c) => c.id !== "all")
        .map((c) => `<h2 class="text-base font-bold">${esc(c.name)}</h2>${toolLinks(TOOLS.filter((t) => t.category === c.id).map((t) => t.id))}`)
        .join("")
  );

const extraBody = (id: string) => {
  const extra = GUIDE_EXTRAS[id];
  if (!extra) return "";
  const row = (tag: "th" | "td", cells: string[]) =>
    `<tr>${cells.map((c) => `<${tag} class="py-2 pr-4">${esc(c)}</${tag}>`).join("")}</tr>`;
  return (
    `<h2 class="text-base font-bold">${esc(extra.exampleTitle)}</h2><p>${esc(extra.exampleText)}</p>` +
    `<div class="overflow-x-auto"><table class="w-full text-left text-xs break-keep"><thead>${row("th", extra.table[0])}</thead>` +
    `<tbody>${extra.table.slice(1).map((r) => row("td", r)).join("")}</tbody></table></div><p>${esc(extra.exampleNote)}</p>` +
    `<h2 class="text-base font-bold">이럴 때는 이렇게</h2>` +
    extra.tips.map((t) => `<h3 class="font-semibold">${esc(t.title)}</h3><p>${esc(t.text)}</p>`).join("") +
    (extra.links ?? []).map((l) => `<p><a class="text-indigo-600" href="${l.href}">${esc(l.label)}</a></p>`).join("")
  );
};

const toolBody = (id: string) => {
  const tool = TOOLS.find((t) => t.id === id)!;
  const guide = GUIDES[id];
  const related = TOOLS.filter((t) => t.id !== id && t.category === tool.category).map((t) => t.id);
  return wrap(
    `<p><a class="text-indigo-600" href="/">OmniTools 전체 도구</a></p>` +
      `<h1 class="text-xl font-bold">${esc(tool.koreanName)}</h1><p>${esc(tool.description)}</p>` +
      `<h2 class="text-base font-bold">이 도구는</h2><p>${esc(guide.intro)}</p>` +
      `<h2 class="text-base font-bold">사용 방법</h2>${list("ol", guide.steps)}` +
      extraBody(id) +
      `<h2 class="text-base font-bold">계산 기준과 주의할 점</h2>${list("ul", guide.notes)}` +
      `<h2 class="text-base font-bold">자주 묻는 질문</h2>${guide.faq.map((f) => `<h3 class="font-semibold">${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join("")}` +
      (related.length ? `<h2 class="text-base font-bold">같은 분류의 다른 도구</h2>${toolLinks(related)}` : "")
  );
};

const setBody = (html: string, body: string) => html.replace('<div id="root"></div>', () => `<div id="root">${body}</div>`);

const setMeta = (html: string, title: string, description: string, url: string) =>
  html
    .replace(/<title>[^<]*<\/title>/, () => `<title>${esc(title)}</title>`)
    .replace(/(<meta (?:name="description"|property="og:description") content=")[^"]*(")/g, (_, a, b) => a + esc(description) + b)
    .replace(/(<meta property="og:title" content=")[^"]*(")/, (_, a, b) => a + esc(title) + b)
    .replace(/(<meta property="og:url" content=")[^"]*(")/, (_, a, b) => a + url + b)
    .replace(/(<link rel="canonical" href=")[^"]*(")/, (_, a, b) => a + url + b);

// 빌드 결과에 도구별 정적 HTML과 사이트맵을 만듭니다. (검색엔진이 스크립트 없이도 내용을 읽을 수 있게)
export function prerender(): Plugin {
  let outDir = "dist";
  return {
    name: "omnitools-prerender",
    apply: "build",
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const indexFile = path.join(outDir, "index.html");
      const template = fs.readFileSync(indexFile, "utf8");
      if (!template.includes('<div id="root"></div>')) throw new Error("prerender: #root를 찾을 수 없습니다.");

      for (const tool of TOOLS) {
        if (!GUIDES[tool.id]) throw new Error(`prerender: ${tool.id} 설명이 없습니다.`);
        const dir = path.join(outDir, "tools", tool.id);
        fs.mkdirSync(dir, { recursive: true });
        const page = setMeta(template, toolTitle(tool.koreanName), tool.description, SITE_URL + toolPath(tool.id));
        fs.writeFileSync(path.join(dir, "index.html"), setBody(page, toolBody(tool.id)));
      }
      fs.writeFileSync(indexFile, setBody(template, homeBody()));

      const urls = ["/", ...TOOLS.map((t) => toolPath(t.id)), "/guide/", ...guidePaths(), ...STATIC_PAGES.map((p) => `/${p}`)];
      fs.writeFileSync(
        path.join(outDir, "sitemap.xml"),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
          urls.map((u) => `  <url><loc>${SITE_URL}${u}</loc></url>`).join("\n") +
          `\n</urlset>\n`
      );
    },
  };
}
