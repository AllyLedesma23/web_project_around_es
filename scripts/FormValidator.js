export default class FormValidator {
  #config;
  #formElement;
  #inputList;
  #submitButton;

  constructor(config, formElement) {
    this.#config = config;
    this.#formElement = formElement;
    this.#inputList = Array.from(
      this.#formElement.querySelectorAll(this.#config.inputSelector),
    );
    this.#submitButton = this.#formElement.querySelector(
      this.#config.submitButtonSelector,
    );
  }

  #showInputError(inputElement, errorMessage) {
    const errorElement = this.#formElement.querySelector(
      `.${inputElement.name}-input-error`,
    );
    inputElement.classList.add(this.#config.inputErrorClass);
    errorElement.textContent = errorMessage;
    errorElement.classList.add(this.#config.errorClass);
  }

  #hideInputError(inputElement) {
    const errorElement = this.#formElement.querySelector(
      `.${inputElement.name}-input-error`,
    );
    inputElement.classList.remove(this.#config.inputErrorClass);
    errorElement.textContent = "";
    errorElement.classList.remove(this.#config.errorClass);
  }

  #checkInputValidity(inputElement) {
    if (inputElement.validity.valid) {
      this.#hideInputError(inputElement);
    } else {
      this.#showInputError(inputElement, inputElement.validationMessage);
    }
  }

  #hasInvalidInput() {
    return this.#inputList.some((inputElement) => !inputElement.validity.valid);
  }

  #disableButton() {
    this.#submitButton.disabled = true;
    this.#submitButton.classList.add(this.#config.inactiveButtonClass);
  }

  #enableSubmitButton() {
    this.#submitButton.disabled = false;
    this.#submitButton.classList.remove(this.#config.inactiveButtonClass);
  }

  #toggleButtonState() {
    if (this.#hasInvalidInput()) {
      this.#disableButton();
    } else {
      this.#enableSubmitButton();
    }
  }

  #addInputListeners() {
    this.#inputList.forEach((inputElement) => {
      inputElement.addEventListener("input", () => {
        this.#checkInputValidity(inputElement);
        this.#toggleButtonState();
      });
    });
  }

  setEventListeners() {
    this.#addInputListeners();
    this.#toggleButtonState();
  }

  resetValidation() {
    this.#inputList.forEach((inputElement) =>
      this.#hideInputError(inputElement),
    );
    this.#toggleButtonState();
  }
}
