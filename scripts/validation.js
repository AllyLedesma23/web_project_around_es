const validationConfig = {
  formSelector: ".popup__form",
  inputSelector: ".popup__input",
  submitButtonSelector: ".popup__button",
  inactiveButtonClass: "popup__button_disabled",
  inputErrorClass: "popup__input_type_error",
  errorClass: "popup__form__input-error_active",
};

function showInputError(formElement, inputElement, config, errorMessage) {
  const errorElement = formElement.querySelector(
    `.${inputElement.name}-input-error`,
  );
  inputElement.classList.add(config.inputErrorClass);
  errorElement.textContent = errorMessage;
  errorElement.classList.add(config.errorClass);
}

function hideInputError(formElement, inputElement, config) {
  const errorElement = formElement.querySelector(
    `.${inputElement.name}-input-error`,
  );
  inputElement.classList.remove(config.inputErrorClass);
  errorElement.classList.remove(config.errorClass);
}

function checkInputValidity(formElement, inputElement, config) {
  if (inputElement.validity.valid) {
    hideInputError(formElement, inputElement, config);
  } else {
    showInputError(
      formElement,
      inputElement,
      config,
      inputElement.validationMessage,
    );
  }
}

function toggleButtonState(inputs, saveButton, config) {
  const isFormValid = Array.from(inputs).every(
    (inputElement) => inputElement.validity.valid,
  );
  saveButton.disabled = !isFormValid;

  if (!isFormValid) {
    saveButton.classList.add(config.inactiveButtonClass);
  } else {
    saveButton.classList.remove(config.inactiveButtonClass);
  }
}

function enableValidation(config) {
  const formList = Array.from(document.querySelectorAll(config.formSelector));

  formList.forEach((formElement) => {
    formElement.addEventListener("submit", (evt) => evt.preventDefault());

    const inputs = Array.from(
      formElement.querySelectorAll(config.inputSelector),
    );
    const saveButton = formElement.querySelector(config.submitButtonSelector);

    toggleButtonState(inputs, saveButton, config);

    inputs.forEach((inputElement) => {
      inputElement.addEventListener("input", () => {
        checkInputValidity(formElement, inputElement, config);
        toggleButtonState(inputs, saveButton, config);
      });
    });
  });
}

enableValidation(validationConfig);

function resetValidation(config) {
  const formList = Array.from(document.querySelectorAll(config.formSelector));

  formList.forEach((formElement) => {
    const inputs = Array.from(
      formElement.querySelectorAll(config.inputSelector),
    );
    const saveButton = formElement.querySelector(config.submitButtonSelector);

    inputs.forEach((inputElement) => {
      hideInputError(formElement, inputElement, config);
    });

    toggleButtonState(inputs, saveButton, config);
  });
}
