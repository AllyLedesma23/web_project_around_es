export default class Card {
  #name;
  #link;
  #cardSelector;
  #element;
  #handleCardClick;

  constructor(data, cardSelector, handleCardClick) {
    this.#name = data.name;
    this.#link = data.link;
    this.#cardSelector = cardSelector;
    this.#handleCardClick = handleCardClick;
  }

  #getTemplate() {
    const cardElement = document
      .querySelector(this.#cardSelector)
      .content.querySelector(".card")
      .cloneNode(true);

    return cardElement;
  }

  #handleLikeButton() {
    this.#element
      .querySelector(".card__like-button")
      .classList.toggle("card__like-button_is-active");
  }

  #handleDeleteButton() {
    this.#element.remove();
  }

  #handleImageClick() {
    this.#handleCardClick(this.#name, this.#link);
  }

  #setEventListeners() {
    this.#element
      .querySelector(".card__like-button")
      .addEventListener("click", () => {
        this.#handleLikeButton();
      });

    this.#element
      .querySelector(".card__delete-button")
      .addEventListener("click", () => {
        this.#handleDeleteButton();
      });

    this.#element
      .querySelector(".card__image")
      .addEventListener("click", () => {
        this.#handleImageClick();
      });
  }

  generateCard() {
    this.#element = this.#getTemplate();
    this.#setEventListeners();

    this.#element.querySelector(".card__title").textContent = this.#name;
    const cardImage = this.#element.querySelector(".card__image");
    cardImage.src = this.#link;
    cardImage.alt = this.#name;

    return this.#element;
  }
}
