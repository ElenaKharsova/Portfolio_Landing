export function addBookModal() {
  const body = document.querySelector("body");
  const html = document.querySelector("html");
  const buttons = document.querySelectorAll(".price-card__btn");

  const closeBtn = document.querySelector(".modal__close-btn");
  closeBtn.addEventListener("click", e => closeModal(e));

  const modal = document.querySelector(".modal-book");
  modal.addEventListener("cancel", e => closeModal(e));
  modal.addEventListener("click", (e) => {
    console.log(e.target);
    if (e.target === modal) closeModal();
  });

  buttons.forEach((btn) => {
    btn.addEventListener("click", event => {
      const marginSize = window.innerWidth - html.clientWidth;
      if (marginSize) {
        html.style.marginRight = `${marginSize}px`;
      }
      event.preventDefault();
      modal.showModal();

      body.classList.add("unscroll");
    })
  })

  function closeModal(e){
    modal.close();
    html.style.marginRight = "";
    body.classList.remove("unscroll");
  }    
}