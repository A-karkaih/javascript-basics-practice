const todoList = [
  { name: "make dinner", dueDate: "2022-12-22" },
  { name: "wash dishes", dueDate: "2025-09-22" },
  { name: "watch youtube", dueDate: "2026-10-22" },
];
renderTodoList();
function renderTodoList() {
  let todolistHtml = "";
  for (let i = 0; i < todoList.length; i++) {
    const todoObject = todoList[i];
    // const name = todoObject.name;
    // const dueDate = todoObject.dueDate;
    const { name, dueDate } = todoObject;
    const html = `
    <div>${name} </div>
    <div>${dueDate} </div>  
    <button onclick="
    todoList.splice(${i},1);
    renderTodoList();
    " class="delete-todo-button" >Delete</button>
    `;
    todolistHtml += html;
  }
  console.log(todolistHtml);
  document.querySelector(".js-todo-list").innerHTML = todolistHtml;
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
