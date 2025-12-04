import Card from "./Card.js";

export default class DefaultCard extends Card {
  constructor(data, cardSelector) {
    super(cardSelector);
    this.text = data.text;
  }
  generateCard() {
    this.element = super.copyTemplate();
    this.element.querySelector(".cardText").textContent = this.text;
    return this.element;
  }
}
