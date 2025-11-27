export function addScrollButton(){
  const btn = document.querySelector(".scroll__btn");
  const target = document.querySelector("#about");

  if(!btn || ! target) return;
  
  btn.addEventListener("click", (e)=>{
    target.scrollIntoView();
  })  
}