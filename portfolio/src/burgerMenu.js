export function addBurgerMenu(){
  const burgerMenu = document.querySelector(".burger-menu");
  const navMenu = document.querySelector(".header__nav");

  burgerMenu.addEventListener("click", () => {
    navMenu.classList.toggle("header__nav_active");
    burgerMenu.classList.toggle("burger-menu_active");
    document.querySelector("body").classList.toggle("unscroll");
  })

  navMenu.addEventListener("click", (event) => {
    if(event.target.classList.contains("header__link")) {
      navMenu.classList.remove("header__nav_active");
      burgerMenu.classList.remove("burger-menu_active");
    }
    document.querySelector("body").classList.remove("unscroll");
  });
}