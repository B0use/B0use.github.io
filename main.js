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

const dockLinks = [...document.querySelectorAll(".dock a")];
const sections = [
  { id: "profile", link: dockLinks[0] },
  { id: "work", link: dockLinks[1] },
  { id: "contact", link: dockLinks[2] },
];

function updateDock() {
  const y = window.scrollY + window.innerHeight * 0.35;
  let active = sections[0];
  for (const section of sections) {
    const el = document.getElementById(section.id);
    if (el && el.offsetTop <= y) active = section;
  }
  for (const link of dockLinks) link.classList.toggle("is-active", link === active.link);
}

updateDock();
window.addEventListener("scroll", updateDock, { passive: true });

const typedName = document.getElementById("typed-name");
const names = ["Boss", "Ratchaphon"];
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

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
