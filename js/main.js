// USTPN site script: footer year and the join form.

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

// The site is static, so there is no server to receive the form.
// Submitting builds an email to the network and opens it in the visitor's
// email app. To send directly instead, point CONTACT_ENDPOINT at a form
// service that accepts a JSON POST and the form will use it.
const CONTACT_EMAIL = "contact@ustpn.org";
const CONTACT_ENDPOINT = "";

const form = document.getElementById("join-form");
const status = document.getElementById("form-status");

if (form && status) {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form));

    if (CONTACT_ENDPOINT) {
      status.textContent = "Sending your message.";
      try {
        const response = await fetch(CONTACT_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(data),
        });
        if (!response.ok) throw new Error(String(response.status));
        form.reset();
        status.textContent = "Message sent. We will reply by email.";
      } catch {
        status.textContent = `Your message was not sent. Email ${CONTACT_EMAIL} instead.`;
      }
      return;
    }

    const subject = `${data.interest} (${data.name})`;
    const body = `${data.message}\n\n${data.name}\n${data.email}`;
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    status.textContent = `Your email app should open with the message ready to send. If it does not, email ${CONTACT_EMAIL}.`;
  });
}

// Links such as "Get involved" carry a data-interest value; following one
// preselects that option in the join form.
document.querySelectorAll("a[data-interest]").forEach((link) => {
  link.addEventListener("click", () => {
    const select = document.getElementById("interest");
    if (select) select.value = link.dataset.interest;
  });
});

// Other pages link here as index.html?interest=events#join to preselect a
// form option.
const INTEREST_SHORTCUTS = { events: "Events and workshops", chapter: "Starting a chapter", sponsor: "Sponsoring USTPN", partner: "Partnering with USTPN", tech: "Suggesting a tech link" };
const wanted = INTEREST_SHORTCUTS[new URLSearchParams(window.location.search).get("interest")];
const interestSelect = document.getElementById("interest");
if (wanted && interestSelect) interestSelect.value = wanted;
