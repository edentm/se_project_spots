const editButton= document.querySelector(".profile__edit-button");
const editModal = document.querySelector("#edit-profile-modal");
const closeButton = editModal.querySelector(".modal__close-btn");

editButton.addEventListener("click", () => {
  editModal.classList.add("modal_is-opened");
});

closeButton.addEventListener("click", () => {
  editModal.classList.remove("modal_is-opened");
});


const newpostButton= document.querySelector(".profile__add-button");
const newpostModal = document.querySelector("#new-post-modal");
const newpostClosebutton = newpostModal.querySelector(".modal__close-btn");

newpostButton.addEventListener("click", () => {
  newpostModal.classList.add("modal_is-opened");
});

newpostClosebutton.addEventListener("click", () => {
  newpostModal.classList.remove("modal_is-opened");
});
