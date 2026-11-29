const defaultTasks = [
  "Сделать проектную работу",
  "Полить цветы",
  "Пройти туториал по Реакту",
  "Сделать фронт для своего проекта",
  "Прогуляться по улице в солнечный день",
  "Помыть посуду",
];

const listElement = document.querySelector(".to-do__list");
const formElement = document.querySelector(".to-do__form");
const inputElement = document.querySelector(".to-do__input");
const taskTemplate = document.getElementById("to-do__item-template");

function loadTasks() {
  const savedTasks = localStorage.getItem("tasks");

  return savedTasks ? JSON.parse(savedTasks) : defaultTasks;
}

function getTaskTexts() {
  const taskTextElements = document.querySelectorAll(".to-do__item-text");

  return Array.from(taskTextElements, (element) => element.textContent);
}

function saveTasks() {
  // Сохраняем текущие тексты и порядок задач из списка на странице.
  localStorage.setItem("tasks", JSON.stringify(getTaskTexts()));
}

function createTaskElement(taskText) {
  const taskElement = taskTemplate.content
    .querySelector(".to-do__item")
    .cloneNode(true);
  const textElement = taskElement.querySelector(".to-do__item-text");
  const deleteButton = taskElement.querySelector(".to-do__item-button_type_delete");
  const duplicateButton = taskElement.querySelector(
    ".to-do__item-button_type_duplicate",
  );
  const editButton = taskElement.querySelector(".to-do__item-button_type_edit");

  textElement.textContent = taskText;

  deleteButton.addEventListener("click", () => {
    taskElement.remove();
    saveTasks();
  });

  duplicateButton.addEventListener("click", () => {
    const duplicatedTask = createTaskElement(textElement.textContent);

    listElement.prepend(duplicatedTask);
    saveTasks();
  });

  editButton.addEventListener("click", () => {
    textElement.contentEditable = "true";
    textElement.focus();
  });

  textElement.addEventListener("blur", () => {
    textElement.contentEditable = "false";
    saveTasks();
  });

  return taskElement;
}

loadTasks().forEach((taskText) => {
  listElement.append(createTaskElement(taskText));
});

formElement.addEventListener("submit", (event) => {
  event.preventDefault();

  const taskText = inputElement.value;

  if (taskText.trim() === "") {
    return;
  }

  listElement.prepend(createTaskElement(taskText));
  saveTasks();
  inputElement.value = "";
});
