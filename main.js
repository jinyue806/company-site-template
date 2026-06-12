const header = document.querySelector("[data-header]");
const navToggle = document.querySelector(".nav-toggle");
const form = document.querySelector("[data-contact-form]");
const formNote = document.querySelector("[data-form-note]");

if (header && navToggle) {
  navToggle.addEventListener("click", () => {
    const isOpen = header.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  header.querySelectorAll(".site-nav a").forEach((link) => {
    link.addEventListener("click", () => {
      header.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

document.querySelectorAll(".reveal").forEach((item) => {
  item.classList.add("is-visible");
});

if (form && formNote) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    formNote.textContent =
      "\u5df2\u8bb0\u5f55\u6f14\u793a\u9700\u6c42\u3002\u6b63\u5f0f\u4e0a\u7ebf\u524d\u8bf7\u63a5\u5165\u771f\u5b9e\u90ae\u7bb1\u6216\u540e\u7aef\u63d0\u4ea4\u63a5\u53e3\u3002";
  });
}
