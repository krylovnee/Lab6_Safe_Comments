"use strict";

const form = document.querySelector("#comment-form");
const nameInput = document.querySelector("#comment-name");
const commentInput = document.querySelector("#comment-text");
const nameError = document.querySelector("#name-error");
const commentError = document.querySelector("#comment-error");
const commentList = document.querySelector("#comment-list");
const commentCount = document.querySelector("#comment-count");
const emptyState = document.querySelector("#empty-state");

let nextNumber = 1;

function showError(input, errorElement, message) {
  errorElement.textContent = message;
  if (message) {
    input.setAttribute("aria-invalid", "true");
  } else {
    input.removeAttribute("aria-invalid");
  }
}

function updateCount() {
  const count = commentList.childElementCount;
  commentCount.textContent = `Всего: ${count}`;
  emptyState.hidden = count > 0;
}

function addComment(name, comment, number) {
  const item = document.createElement("li");
  item.className = "comment";

  const header = document.createElement("div");
  header.className = "comment-header";

  const label = document.createElement("span");
  label.className = "comment-number";
  label.textContent = `№ ${number}`;

  const author = document.createElement("strong");
  author.className = "comment-author";
  author.textContent = name;

  const body = document.createElement("p");
  body.className = "comment-body";
  body.textContent = comment;

  const removeButton = document.createElement("button");
  removeButton.type = "button";
  removeButton.className = "remove-button";
  removeButton.textContent = "Удалить";
  removeButton.setAttribute("aria-label", `Удалить комментарий № ${number}`);
  removeButton.addEventListener("click", () => {
    const neighbor = item.nextElementSibling || item.previousElementSibling;
    item.remove();
    updateCount();
    const focusTarget = neighbor?.querySelector(".remove-button") || nameInput;
    focusTarget.focus();
  });

  header.append(label, author, removeButton);
  item.append(header, body);
  commentList.append(item);
  updateCount();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = nameInput.value.trim();
  const comment = commentInput.value.trim();
  const nameLength = Array.from(name).length;
  const commentLength = Array.from(comment).length;
  const invalidName = nameLength < 2 || nameLength > 30;
  const invalidComment = commentLength < 1 || commentLength > 200;

  showError(nameInput, nameError, invalidName ? "Введите имя длиной от 2 до 30 символов." : "");
  showError(commentInput, commentError, invalidComment ? "Введите комментарий длиной от 1 до 200 символов." : "");

  if (invalidName || invalidComment) {
    const firstInvalidInput = invalidName ? nameInput : commentInput;
    firstInvalidInput.focus();
    return;
  }

  addComment(name, comment, nextNumber);
  nextNumber += 1;
  form.reset();
  nameInput.focus();
});

nameInput.addEventListener("input", () => showError(nameInput, nameError, ""));
commentInput.addEventListener("input", () => showError(commentInput, commentError, ""));
