export default class FormValidator {
  constructor({ formSelector, handleFormSubmit }) {
    this.formSelector = formSelector;
    this.handleFormSubmit = handleFormSubmit;
  }
  getTemplateForm() {
    const copyForm = document
      .querySelector(this.formSelector)
      .content.querySelector("form")
      .cloneNode(true);

    return copyForm;
  }

  getInputValue() {
    this.inputList = this.element.querySelectorAll(".inputText");
    this.formValues = {};
    this.inputList.forEach((i) => {
      this.formValues[i.name] = i.value;
    });
    return this.formValues;
  }

  generateForm() {
    this.element = this.getTemplateForm();
    this.setEventListeners();
    return this.element;
  }

  setEventListeners() {
    this.element.addEventListener("submit", (event) => {
      event.preventDefault();
      this.handleFormSubmit(this.getInputValue());
      this.element.reset();
    });
  }
}
