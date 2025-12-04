export default class Section {
  constructor({ data, renderer }, containerName) {
    this.renderedItems = data;
    this.renderer = renderer;
    this.container = document.querySelector(containerName);
  }
  renderItems() {
    this.renderedItems.forEach((item) => {
      const cardElement = this.renderer(item);
      this.setItem(cardElement);
    });
  }
  setItem(item) {
    this.container.append(item);
    this.container.scrollTop = this.container.scrollHeight;
  }
}
