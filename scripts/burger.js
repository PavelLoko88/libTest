document.addEventListener("DOMContentLoaded", () => {
  const btnBurger = document.getElementById("burgerBtn");
  const openBurger = document.querySelector(".burgerIcon");
  const closeBurger = document.querySelector(".burgerCloseIcon");
  const menuBurger = document.querySelector(".burgerMenu");
  const headerLogo = document.querySelector(".headerLogoImage");
  const burgerLogo = document.querySelector(".headerLogoImageBurger");
  const links = document.querySelectorAll(".burgerMenuItem");

  let burgerState = false;

  function updateStateBurger() {
    if (burgerState) {
      openBurger.style.opacity = 0;
      closeBurger.style.opacity = 1;
      headerLogo.style.opacity = 0;
      burgerLogo.style.opacity = 1;
      menuBurger.style.transform = `translateX(0)`;
    } else {
      openBurger.style.opacity = 1;
      closeBurger.style.opacity = 0;
      headerLogo.style.opacity = 1;
      burgerLogo.style.opacity = 0;
      menuBurger.style.transform = `translateX(100%)`;
    }
  }

  function burgerSwitch(state) {
    burgerState = !state;
    updateStateBurger();
  }

  btnBurger.addEventListener("click", () => {
    burgerSwitch(burgerState);
  });

  links.forEach((link) => {
    link.addEventListener("click", () => {
      if (burgerState) {
        burgerSwitch(burgerState);
      }
    });
  });
  updateStateBurger();
});
