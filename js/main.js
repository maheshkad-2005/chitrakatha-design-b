// Design B - small interactions: mobile menu, gallery strip, film modal, enquiry form.

document.addEventListener("DOMContentLoaded", () => {
  const menuBtn = document.querySelector(".menu-btn");
  const menu = document.getElementById("mobile-menu");

  menuBtn.addEventListener("click", () => {
    const open = menu.hidden;
    menu.hidden = !open;
    menuBtn.setAttribute("aria-expanded", open);
    menuBtn.textContent = open ? "Close" : "Menu";
  });

  menu.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      menu.hidden = true;
      menuBtn.setAttribute("aria-expanded", "false");
      menuBtn.textContent = "Menu";
    })
  );

  // gallery strip arrows
  const strip = document.getElementById("strip");
  document.querySelectorAll("[data-strip]").forEach((btn) =>
    btn.addEventListener("click", () => {
      strip.scrollBy({ left: Number(btn.dataset.strip) * strip.clientWidth * 0.6, behavior: "smooth" });
    })
  );

  // film modal (swap for a YouTube / Vimeo embed when the film is ready)
  const modal = document.getElementById("film-modal");
  document.getElementById("film-btn").addEventListener("click", () => {
    modal.hidden = false;
    document.getElementById("film-close").focus();
  });
  document.getElementById("film-close").addEventListener("click", () => (modal.hidden = true));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") modal.hidden = true;
  });

  // enquiry form
  const form = document.getElementById("enquiry");
  const msg = document.getElementById("b-msg");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = form.elements.name.value.trim();
    const phone = form.elements.phone.value.replace(/[\s-]/g, "");

    if (name.length < 2) return (msg.textContent = "Please add your name.");
    if (!/^[6-9]\d{9}$/.test(phone)) return (msg.textContent = "Please add a valid 10-digit mobile number.");

    // TODO: connect to the form service on the live site
    msg.textContent = `Thank you, ${name}. This is a design preview, so nothing was sent.`;
  });

  document.getElementById("year").textContent = new Date().getFullYear();
});
