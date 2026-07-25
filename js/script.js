// ===== Footer year =====
document.getElementById("year").textContent = new Date().getFullYear();

// ===== Window minimize / close (purely cosmetic, non-destructive) =====
document.querySelectorAll("[data-window]").forEach((win) => {
  const minBtn = win.querySelector('[data-action="minimize"]');
  const closeBtn = win.querySelector('[data-action="close"]');

  minBtn?.addEventListener("click", () => {
    win.classList.toggle("is-minimized");
  });

  closeBtn?.addEventListener("click", () => {
    win.classList.add("is-closed");
    showReopenChip(win);
  });
});

function showReopenChip(win) {
  const title = win.querySelector(".window-title")?.textContent?.trim() || "window";
  const chip = document.createElement("button");
  chip.className = "btn btn-ghost btn-sm reopen-chip";
  chip.style.position = "fixed";
  chip.style.bottom = "20px";
  chip.style.left = "50%";
  chip.style.transform = "translateX(-50%)";
  chip.style.zIndex = "60";
  chip.textContent = `Reopen ${title} ↺`;
  chip.addEventListener("click", () => {
    win.classList.remove("is-closed");
    chip.remove();
  });
  document.body.appendChild(chip);
  setTimeout(() => chip.remove(), 6000);
}

// ===== Dock navigation (smooth scroll + reopen target window if closed) =====
document.querySelectorAll(".dock-item[data-target]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = document.querySelector(btn.dataset.target);
    if (!target) return;
    target.classList.remove("is-closed", "is-minimized");
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

// ===== Mobile hamburger menu =====
const hamburger = document.getElementById("hamburger");
const topbar = document.querySelector(".topbar");
hamburger?.addEventListener("click", () => {
  topbar.classList.toggle("nav-open");
});
document.querySelectorAll(".topnav a").forEach((link) => {
  link.addEventListener("click", () => topbar.classList.remove("nav-open"));
});

// ===== Trash easter egg =====
const trashIcon = document.getElementById("trashIcon");
const trashModal = document.getElementById("trashModal");
const trashClose = document.getElementById("trashClose");
trashIcon?.addEventListener("click", () => trashModal.classList.add("is-open"));
trashClose?.addEventListener("click", () => trashModal.classList.remove("is-open"));
trashModal?.addEventListener("click", (e) => {
  if (e.target === trashModal) trashModal.classList.remove("is-open");
});
