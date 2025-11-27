import "../assets/sass/style.scss";
import { initAccordion } from "./accordion";
import { addBurgerMenu } from "./burgerMenu";
import { addBookModal } from "./modal";   
import { addScrollButton } from "./scrollButton"; 

(function main() {
    addBurgerMenu();
    initAccordion();
    addBookModal();
    addScrollButton();
}) ();
