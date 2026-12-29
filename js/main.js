// BalanceMed — shared site behaviour

document.addEventListener("DOMContentLoaded", () => {
  // Mobile nav toggle
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      nav.classList.toggle("is-open");
      toggle.setAttribute(
        "aria-expanded",
        nav.classList.contains("is-open") ? "true" : "false"
      );
    });
  }

  // Personalize the /order-product/ page from ?med= query param (cosmetic only)
  const params = new URLSearchParams(window.location.search);
  const med = params.get("med");
  if (med) {
    const label = document.querySelector("[data-med-label]");
    const highlight = document.querySelector(`[data-med-card="${med}"]`);
    const map = {
      semaglutide: "Semaglutide",
      tirzepatide: "Tirzepatide",
      orforglipron: "Orforglipron",
    };
    if (label && map[med]) {
      label.textContent = map[med];
    }
    if (highlight) {
      highlight.classList.add("is-highlighted");
      highlight.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  // Booking form: static site, no backend — show a confirmation state instead of submitting
  const form = document.querySelector("form.booking-form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const success = document.querySelector(".form-success");
      form.style.display = "none";
      if (success) success.style.display = "block";
    });
  }
});

// Keep filled-in form fields across live edits to this page (claude.ai artifact preview only)
const h = window.claude?.hot,
  $ = (i) => document.getElementById(i),
  v = (e) => (/checkbox|radio/.test(e.type) ? e.checked : e.value),
  was = {},
  t = {};
let n = 0;
const L = new Promise((r) =>
  addEventListener("DOMContentLoaded", r)
).then(() =>
  document.querySelectorAll("input,textarea,select").forEach((e) => {
    was[e.id] = v(e);
  })
);
for (const x of ["keydown", "pointerdown"])
  addEventListener(x, (e) => e.isTrusted && (n = 0), true);
addEventListener(
  "input",
  (e) => {
    t[e.target.id] = 1;
    h?.snapshot(() => ({
      _: Object.keys(t)
        .filter((i) => i in was && $(i))
        .map((i) => [i, was[i], v($(i))]),
      n: n + 1,
    }));
  },
  true
);
h?.ready(async (d) => {
  await L;
  if ((n = d.n | 0) < 9)
    d._?.forEach(([i, a, b]) => {
      const e = $(i),
        c = e && v(e);
      if (e && was[i] === a && c !== b)
        if (b === !!b) e.click();
        else if (((e.value = b), e.value !== b)) e.value = c;
        else
          for (const x of ["input", "change"])
            e.dispatchEvent(new Event(x, { bubbles: true }));
    });
});
