import Card from "./Card.js";
import FormValidator from "./FormValidator.js";
import { openModal, closeModal } from "./utils.js";

const initialCards = [
  {
    name: "Valle de Yosemite",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_yosemite.jpg",
  },
  {
    name: "Lago Louise",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_lake-louise.jpg",
  },
  {
    name: "Montañas Calvas",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_bald-mountains.jpg",
  },
  {
    name: "Latemar",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_latemar.jpg",
  },
  {
    name: "Parque Nacional de la Vanoise",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_vanoise.jpg",
  },
  {
    name: "Lago di Braies",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_lago.jpg",
  },
];

const validationConfig = {
  formSelector: ".popup__form",
  inputSelector: ".popup__input",
  submitButtonSelector: ".popup__button",
  inactiveButtonClass: "popup__button_disabled",
  inputErrorClass: "popup__input_type_error",
  errorClass: "popup__input-error_active",
};
const editButton = document.querySelector(".profile__edit-button");
const addButton = document.querySelector(".profile__add-button");
const editModal = document.querySelector("#edit-popup");
const addModal = document.querySelector("#new-card-popup");
const imageModal = document.querySelector("#image-popup");
const imageModalPic = imageModal.querySelector(".popup__image");
const imageModalCaption = imageModal.querySelector(".popup__caption");
const imageModalCloseButton = imageModal.querySelector(".popup__close");
const closeButtonEdit = editModal.querySelector(".popup__close");
const closeButtonAdd = addModal.querySelector(".popup__close");
const closeButtonImage = imageModal.querySelector(".popup__close");
const titleProfile = document.querySelector(".profile__title");
const descriptionProfile = document.querySelector(".profile__description");
const nameInput = editModal.querySelector(".popup__input_type_name");
const descriptionInput = editModal.querySelector(
  ".popup__input_type_description",
);
const placeNameInput = addModal.querySelector(".popup__input_type_card-name");
const linkInput = addModal.querySelector(".popup__input_type_url");
const formEdit = editModal.querySelector("#edit-profile-form");
const formAdd = addModal.querySelector("#new-card-form");
const cardsContainer = document.querySelector(".cards__list");
const editFormValidator = new FormValidator(validationConfig, formEdit);
const addFormValidator = new FormValidator(validationConfig, formAdd);

editFormValidator.setEventListeners();
addFormValidator.setEventListeners();

function fillProfileForm() {
  nameInput.value = titleProfile.textContent;
  descriptionInput.value = descriptionProfile.textContent;
}

function handleOpenEditModal() {
  fillProfileForm();
  editFormValidator.resetValidation();
  openModal(editModal);
}

function handleOpenAddModal() {
  addFormValidator.resetValidation();
  openModal(addModal);
}

function handleProfileFormSubmit(evt) {
  evt.preventDefault();

  titleProfile.textContent = nameInput.value;
  descriptionProfile.textContent = descriptionInput.value;

  closeModal(editModal);
}

function handleCardFormSubmit(evt) {
  evt.preventDefault();
  renderCard(placeNameInput.value, linkInput.value, cardsContainer);

  placeNameInput.value = "";
  linkInput.value = "";

  closeModal(addModal);
}

function handleCardClick(name, link) {
  openModal(imageModal);
  imageModalPic.src = link;
  imageModalPic.alt = name;
  imageModalCaption.textContent = name;
}

editButton.addEventListener("click", () => handleOpenEditModal());
addButton.addEventListener("click", () => handleOpenAddModal());

document.addEventListener("click", (event) => {
  if (
    event.target.classList.contains("popup_is-opened") &&
    !event.target.closest(".popup__content")
  ) {
    closeModal(event.target);
  }
});

closeButtonEdit.addEventListener("click", () => closeModal(editModal));
closeButtonAdd.addEventListener("click", () => closeModal(addModal));
closeButtonImage.addEventListener("click", () => closeModal(imageModal));

formEdit.addEventListener("submit", handleProfileFormSubmit);

formAdd.addEventListener("submit", handleCardFormSubmit);

initialCards.forEach(function (card) {
  renderCard(card.name, card.link, cardsContainer);
});

function renderCard(name, link, container) {
  const cardElement = new Card(
    { name, link },
    "#card-template",
    handleCardClick,
  ).generateCard();
  container.prepend(cardElement);
}
