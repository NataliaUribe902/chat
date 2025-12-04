export default class Card {
  constructor(cardSelector) {
    this.cardSelector = cardSelector;
  }
  copyTemplate() {
    const newMessage = document
      .querySelector(this.cardSelector)
      .content.querySelector(".card")
      .cloneNode(true);

    return newMessage;
  }
}
