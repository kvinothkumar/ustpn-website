// Generates the kolam line art used on the site and injects it into the HTML.
// A kolam is drawn as one unbroken line looping around a grid of dots. Here the
// line is a "mirror curve": it travels diagonally between dots and turns at the
// edge of the grid. When columns and rows share no common factor, a single
// closed line passes around every dot.
// Usage: node tools/kolam.mjs   (rewrites the KOLAM blocks in every page)
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

// With people = true each dot is drawn as a person (head and shoulders) in one
// of the three logo colours, so the kolam reads as members joined by one thread.
const PEOPLE_COLOURS = ["#f0b323", "#62d6a0", "#a48bf5"];

function kolam(cols, rows, cell = 40, pad = 8, cls = "kolam", people = false) {
  const h = cell / 2, W = cols * 2, H = rows * 2;
  const pts = [];
  let x = 1, y = 0, dx = 1, dy = 1;
  do {
    pts.push([x, y]);
    x += dx; y += dy;
    if (x === 0 || x === W) dx = -dx;
    if (y === 0 || y === H) dy = -dy;
  } while (!(x === 1 && y === 0 && dx === 1 && dy === 1));
  const P = (i) => pts[(i + pts.length) % pts.length].map((v) => v * h + pad);
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const f = (p) => p.map((v) => +v.toFixed(1)).join(" ");
  let d = `M${f(mid(P(0), P(1)))}`;
  for (let i = 1; i <= pts.length; i++) d += `Q${f(P(i))} ${f(mid(P(i), P(i + 1)))}`;
  d += "Z";
  let dots = "";
  for (let j = 0; j < rows; j++)
    for (let i = 0; i < cols; i++)
    {
      const cx = (2 * i + 1) * h + pad, cy = (2 * j + 1) * h + pad;
      if (people) {
        const fill = PEOPLE_COLOURS[(i + 2 * j) % 3];
        dots += `<g fill="${fill}"><circle cx="${cx}" cy="${cy - 4.6}" r="3.5"/><path d="M${cx - 6.2} ${cy + 7.6}a6.2 6.8 0 0 1 12.4 0Z"/></g>`;
      } else dots += `<circle cx="${cx}" cy="${cy}" r="3.2"/>`;
    }
  const w = cols * cell + pad * 2, ht = rows * cell + pad * 2;
  return `<svg class="${cls}" viewBox="0 0 ${w} ${ht}" aria-hidden="true" focusable="false"><path class="kolam-line" pathLength="1" d="${d}"/><g class="kolam-dots">${dots}</g></svg>`;
}

const blocks = {
  HERO: kolam(4, 5, 40, 8, "kolam kolam-hero", true),
  STRIP: kolam(23, 2, 40, 8, "kolam kolam-strip", true),
};

for (const file of ["index.html", "faq.html", "events.html", "chapters.html", "contact.html"]) {
  const p = join(root, file);
  let s = readFileSync(p, "utf8");
  for (const [k, svg] of Object.entries(blocks))
    s = s.replace(new RegExp(`<!--KOLAM_${k}-->[\\s\\S]*?<!--/KOLAM_${k}-->`, "g"), `<!--KOLAM_${k}-->${svg}<!--/KOLAM_${k}-->`);
  writeFileSync(p, s);
  console.log("updated", file);
}
