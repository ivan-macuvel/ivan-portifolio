const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    menuButton.setAttribute("aria-expanded", String(open));
  });
  nav.querySelectorAll("a").forEach((link) =>
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
    }),
  );
}

const form = document.querySelector("#contact-form");
if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const subject = encodeURIComponent(
      `Contacto através do portfólio — ${data.get("name")}`,
    );
    const body = encodeURIComponent(
      `Nome: ${data.get("name")}\nEmail: ${data.get("email")}\n\nMensagem:\n${data.get("message")}`,
    );
    window.location.href = `mailto:macuvel13@gmail.com?subject=${subject}&body=${body}`;
  });
}
