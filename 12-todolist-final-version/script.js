const todoList = [
  { name: "make dinner", dueDate: "2022-12-22" },
  { name: "wash dishes", dueDate: "2025-09-22" },
  { name: "watch youtube", dueDate: "2026-10-22" },
];
renderTodoList();
function renderTodoList() {
  let todolistHtml = "";
  // todoObject = value
  todoList.forEach((todoObject, index) => {
    const { name, dueDate } = todoObject;
    const html = `
    <div>${name} </div>
    <div>${dueDate} </div>  
    <button class="delete-todo-button js-delete-todo-button">Delete</button>`;
    todolistHtml += html;
  });

  console.log(todolistHtml);
  document.querySelector(".js-todo-list").innerHTML = todolistHtml;
  // AddEventListner for delete button
  document
    .querySelectorAll(".js-delete-todo-button")
    .forEach((deleteButton, index) => {
      deleteButton.addEventListener("click", () => {
        todoList.splice(index, 1);
        renderTodoList();
      });
    });
}

function addNames() {
  const nameElement = document.querySelector(".js-name-input");
  const dueDateElement = document.querySelector(".js-due-date-input");
  const name = nameElement.value;
  const dueDate = dueDateElement.value;
  todoList.push({ name, dueDate });
  console.log(todoList);

  nameElement.value = "";
  const currentDate = new Date();
  dueDateElement.value = currentDate;
  renderTodoList();
}
// AddEventListner
document.querySelector(".js-todo-button").addEventListener("click", () => {
  addNames();
});
