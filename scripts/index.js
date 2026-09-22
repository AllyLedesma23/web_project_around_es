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

const editButton = document.querySelector(".profile__edit-button");
const addButton = document.querySelector(".profile__add-button");
const editModal = document.querySelector("#edit-popup");
const addModal = document.querySelector("#new-card-popup");
const imageModal = document.querySelector("#image-popup");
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

const cardTemplate = document
  .querySelector("#card-template")
  .content.querySelector(".card");

const cardsContainer = document.querySelector(".cards__list");

function openModal(modal) {
  modal.classList.add("popup_is-opened");
  document.addEventListener("keydown", handleEscClose);
}

function closeModal(modal) {
  modal.classList.remove("popup_is-opened");
  resetValidation(validationConfig);
  document.removeEventListener("keydown", handleEscClose);
}

function fillProfileForm() {
  nameInput.value = titleProfile.textContent;
  descriptionInput.value = descriptionProfile.textContent;
}

function handleOpenEditModal() {
  fillProfileForm();
  openModal(editModal);
}

function handleOpenAddModal() {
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

function handleEscClose(evt) {
  if (evt.key === "Escape") {
    const openedModal = document.querySelector(".popup_is-opened");
    if (openedModal) {
      closeModal(openedModal);
    }
  }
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

function getCardElement(name, link) {
  const cardElement = cardTemplate.cloneNode(true);

  const cardTitle = cardElement.querySelector(".card__title");
  const cardImage = cardElement.querySelector(".card__image");
  const cardLikeButton = cardElement.querySelector(".card__like-button");
  const cardDeleteButton = cardElement.querySelector(".card__delete-button");

  cardTitle.textContent = name;
  cardImage.src = link;
  cardImage.alt = name;

  cardLikeButton.addEventListener("click", (evt) => {
    evt.target.classList.toggle("card__like-button_is-active");
  });

  cardDeleteButton.addEventListener("click", (evt) => {
    evt.target.closest(".card").remove();
  });

  cardImage.addEventListener("click", () => {
    openModal(imageModal);
    const modalImage = imageModal.querySelector(".popup__image");
    const modalCaption = imageModal.querySelector(".popup__caption");

    modalCaption.textContent = name;
    modalImage.src = link;
    modalImage.alt = name;
  });

  return cardElement;
}

function renderCard(name, link, container) {
  const cardElement = getCardElement(name, link);
  container.prepend(cardElement);
}
