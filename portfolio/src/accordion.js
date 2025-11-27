import { setStateToLocalStorage, getStateFromLocalStorage } from "./localStorage";

export function initAccordion() {
  const accordionItems = document.querySelectorAll('.accordion__item');
  const questionIndexOpened = getStateFromLocalStorage();
  initializationAccordion(accordionItems, questionIndexOpened);


  accordionItems.forEach(item => {    
    const question = item.querySelector(".accordion__question");
    const answer = item.querySelector(".accordion__answer");
    
    question.addEventListener("click", () => {
      const questionsOpened = document.querySelectorAll(".accordion__item:has(.accordion__answer_isOpened)");
      questionsOpened.forEach((el) => {
        if (el !== item) {
          el.querySelector(".accordion__answer").classList.remove("accordion__answer_isOpened");
          el.querySelector(".accordion__plus-btn").classList.remove("plus-btn_isOpened");
        }
      });
      question.querySelector(".accordion__plus-btn").classList.toggle("plus-btn_isOpened");  
      answer.classList.toggle("accordion__answer_isOpened");  

      const questionsOpenedCurrent = document.querySelectorAll(".accordion__item:has(.accordion__answer_isOpened)");
      for(let i = 0; i < accordionItems.length; i++){
        if (accordionItems[i] === questionsOpenedCurrent[0]){
          setStateToLocalStorage(i);
          return;
        }
      }
      setStateToLocalStorage(null);
    })
  })
}



function initializationAccordion(accordionItems, questionIndexOpened) {
  closeAllQuestion(accordionItems);

  if (questionIndexOpened !== null) {
    openQuestion(accordionItems, questionIndexOpened);
  }
}


function closeAllQuestion(accordionItems){
  accordionItems.forEach(accordionItem => {
    accordionItem.querySelector(".accordion__answer").classList.remove("accordion__answer_isOpened");
    accordionItem.querySelector(".accordion__plus-btn").classList.remove("plus-btn_isOpened");
  })
}

function openQuestion(accordionItems, questionIndexOpened){
  accordionItems[questionIndexOpened].querySelector(".accordion__answer").classList.add("accordion__answer_isOpened");
  accordionItems[questionIndexOpened].querySelector(".accordion__plus-btn").classList.add("plus-btn_isOpened");
}