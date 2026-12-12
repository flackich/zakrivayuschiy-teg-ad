/* этот скрипт использует такие имена классов:
✦ like-icon — для svg-иконки анимированного сердца
✦ card__like-button — для кнопки Like рядом с иконкой
✦ card__icon-button — для кнопки, оборачивающей иконку
✦ card__icon-button — для кнопки, оборачивающей иконку
✦ is-liked — для обозначения состояния лайкнутой иконки в виде сердца
✦ button__text — для обозначения текстового элемента внутри кнопки
Если эти классы поменять в HTML, скрипт перестанет работать. Будьте аккуратны.
*/

const likeHeartArray = document.querySelectorAll(".like-icon");
const likeButtonArray = document.querySelectorAll(".card__like-button");
const iconButtonArray = document.querySelectorAll(".card__icon-button");

iconButtonArray.forEach((iconButton, index) => {
  iconButton.onclick = () =>
    toggleIsLiked(likeHeartArray[index], likeButtonArray[index]);
});

likeButtonArray.forEach((button, index) => {
  button.onclick = () => toggleIsLiked(likeHeartArray[index], button);
});

function toggleIsLiked(heart, button) {
  heart.classList.toggle("is-liked");
  const isLiked = heart.classList.contains("is-liked");
  button.setAttribute("aria-pressed", isLiked);
  const iconButton = heart.closest(".card__icon-button");
  iconButton.setAttribute("aria-pressed", isLiked);
  iconButton.setAttribute(
    "aria-label",
    isLiked ? "Убрать отметку" : "Нравится",
  );
  setButtonText(heart, button);
}

function setButtonText(heart, button) {
  setTimeout(() => {
    button.querySelector(".button__text").textContent =
      heart.classList.contains("is-liked") ? "Unlike" : "Like";
  }, 500);
}
