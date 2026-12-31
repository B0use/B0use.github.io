const clock = document.getElementById("clock-time");

function formatIthacaTime() {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).formatToParts(new Date());

  const hour = parts.find((part) => part.type === "hour")?.value ?? "--";
  const minute = parts.find((part) => part.type === "minute")?.value ?? "--";
  const dayPeriod = parts.find((part) => part.type === "dayPeriod")?.value ?? "";
  clock.textContent = `${hour}:${minute} ${dayPeriod} ET`;
}

formatIthacaTime();
setInterval(formatIthacaTime, 15000);

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const site = document.getElementById("site");
const dockLinks = [...document.querySelectorAll(".dock a")];
const sections = dockLinks.map((link) => ({
  id: link.dataset.dock,
  link,
}));

function updateDock() {
  if (!site) return;
  const y = site.scrollTop + site.clientHeight * 0.35;
  let active = sections[0];
  for (const section of sections) {
    const el = document.getElementById(section.id);
    if (!el) continue;
    const top = el.getBoundingClientRect().top - site.getBoundingClientRect().top + site.scrollTop;
    if (top <= y) active = section;
  }
  if (site.scrollTop + site.clientHeight >= site.scrollHeight - 8) {
    active = sections[sections.length - 1];
  }
  for (const link of dockLinks) link.classList.toggle("is-active", link === active.link);
}

function scrollToHash(hash, { updateHistory = false } = {}) {
  if (!site || !hash || hash === "#") return;
  const target = document.querySelector(hash);
  if (!target) return;
  const top = target.getBoundingClientRect().top - site.getBoundingClientRect().top + site.scrollTop - 12;
  site.scrollTo({
    top: Math.max(0, top),
    behavior: reduceMotion ? "auto" : "smooth",
  });
  if (updateHistory) history.pushState(null, "", hash);
  updateDock();
}

updateDock();
site?.addEventListener("scroll", updateDock, { passive: true });
window.addEventListener("resize", updateDock);

document.addEventListener("click", (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (!link) return;
  const hash = link.getAttribute("href");
  if (!hash || hash === "#") return;
  event.preventDefault();
  scrollToHash(hash, { updateHistory: true });
});

window.addEventListener("hashchange", () => scrollToHash(location.hash));
if (location.hash) scrollToHash(location.hash);

const typedName = document.getElementById("typed-name");
const names = ["Boss", "Ratchaphon"];

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function typeName(name) {
  typedName.textContent = "";
  for (const char of name) {
    typedName.textContent += char;
    await wait(90);
  }
}

async function deleteName() {
  while (typedName.textContent.length) {
    typedName.textContent = typedName.textContent.slice(0, -1);
    await wait(55);
  }
}

async function cycleNames() {
  let index = 0;
  typedName.textContent = names[index];
  while (true) {
    await wait(1800);
    await deleteName();
    await wait(280);
    index = (index + 1) % names.length;
    await typeName(names[index]);
  }
}

if (typedName && !reduceMotion) {
  cycleNames();
}

const projectRow = document.getElementById("project-row");
if (projectRow) {
  projectRow.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    const delta = event.key === "ArrowRight" ? 272 : -272;
    projectRow.scrollBy({
      left: delta,
      behavior: reduceMotion ? "auto" : "smooth",
    });
    event.preventDefault();
  });
}
