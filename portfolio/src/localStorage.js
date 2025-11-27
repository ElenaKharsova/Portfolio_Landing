export function setStateToLocalStorage (questionsOpened) {
  try {
    localStorage.setItem("questionsOpened", JSON.stringify(questionsOpened));
  } catch (e) {
    throw e;
  }
}

export function getStateFromLocalStorage() {
  let questionsOpened;
  try {
    questionsOpened =  JSON.parse(localStorage.getItem("questionsOpened"));
  } catch (e) {
    throw e;
  }
  return questionsOpened ?? null;
}