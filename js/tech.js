// Renders the "Worth reading" list on the Tech and AI page from tech-data.js.

(function () {
  const list = document.getElementById("picks-list");
  const empty = document.getElementById("picks-empty");
  if (!list) return;

  const picks = (window.USTPN_TECH_PICKS || []).filter((p) => p && p.title && /^https?:\/\//.test(p.link || ""));

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  for (const pick of picks) {
    const item = el("li", "pick");
    if (pick.topic) item.append(el("p", "pick-topic", pick.topic));
    const heading = el("h3");
    const link = el("a", "", pick.title);
    link.href = pick.link;
    link.rel = "noopener";
    heading.append(link);
    item.append(heading);
    const meta = [pick.source, pick.when].filter(Boolean).join(", ");
    if (meta) item.append(el("p", "pick-meta", meta));
    if (pick.note) item.append(el("p", "pick-note", pick.note));
    list.append(item);
  }

  if (empty) empty.hidden = picks.length > 0;
})();
