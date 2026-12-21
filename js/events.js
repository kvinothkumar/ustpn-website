// Renders the events page from the list in events-data.js.

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

// "2027-02-20" is read as a local calendar date so it never shifts by a day.
function parseDate(text) {
  const [y, m, d] = String(text).split("-").map(Number);
  return new Date(y, m - 1, d);
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function eventItem(event, past) {
  const when = parseDate(event.date);
  const item = el("li", "event");

  const date = el("time", "event-date");
  date.dateTime = event.date;
  date.append(el("span", "event-month", MONTHS[when.getMonth()]), el("span", "event-day", String(when.getDate())), el("span", "event-year", String(when.getFullYear())));

  const body = el("div", "event-body");
  if (event.type) body.append(el("p", "event-type", event.type));
  body.append(el("h3", "", event.title));
  const meta = [DAYS[when.getDay()], event.time, event.location].filter(Boolean).join(", ");
  body.append(el("p", "event-meta", meta));
  if (event.description) body.append(el("p", "event-description", event.description));
  if (event.link && !past && /^https?:\/\//.test(event.link)) {
    const link = el("a", "button button-dark", "Register");
    link.href = event.link;
    link.rel = "noopener";
    link.setAttribute("aria-label", `Register for ${event.title}`);
    body.append(link);
  }

  item.append(date, body);
  return item;
}

function renderEvents(events) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const valid = events.filter((e) => e && e.title && !Number.isNaN(parseDate(e.date).getTime()));
  const upcoming = valid.filter((e) => parseDate(e.date) >= today).sort((a, b) => parseDate(a.date) - parseDate(b.date));
  const past = valid.filter((e) => parseDate(e.date) < today).sort((a, b) => parseDate(b.date) - parseDate(a.date));

  const upcomingList = document.getElementById("upcoming-list");
  const empty = document.getElementById("upcoming-empty");
  upcomingList.replaceChildren(...upcoming.map((e) => eventItem(e, false)));
  empty.hidden = upcoming.length > 0;

  const pastSection = document.getElementById("past");
  document.getElementById("past-list").replaceChildren(...past.map((e) => eventItem(e, true)));
  pastSection.hidden = past.length === 0;
}

window.renderEvents = renderEvents;
renderEvents(window.USTPN_EVENTS || []);
