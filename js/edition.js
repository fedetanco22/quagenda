const toggle = document.querySelector(".hamb");
const menu = document.querySelector(".menu");

function setMenu(open) {
  toggle.setAttribute("aria-expanded", String(open));
  menu.classList.toggle("is-open", open);
}

toggle.addEventListener("click", () =>
  setMenu(!menu.classList.contains("is-open")),
);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.classList.contains("is-open")) {
    setMenu(false);
    toggle.focus();
  }
});
document.addEventListener("click", (event) => {
  if (!event.target.closest("header")) setMenu(false);
});

document.querySelectorAll(".navCart__close--icon").forEach((close) => {
  close.setAttribute("role", "button");
  close.setAttribute("aria-label", "Cerrar");
  close.tabIndex = 0;
  close.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") close.click();
  });
});

const cartButton = document.querySelector(".carrito-button");
const cartPanel = document.querySelector(".navCart");
const closeCart = cartPanel.querySelector(".navCart__close--icon");
cartButton.addEventListener("click", () =>
  requestAnimationFrame(() => closeCart.focus()),
);
closeCart.addEventListener("click", () => cartButton.focus());
document.addEventListener("keydown", (event) => {
  if (
    event.key === "Escape" &&
    cartPanel.classList.contains("navCart__showCart")
  ) {
    closeCart.click();
  }
});
