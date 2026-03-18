const names = ["make dinner", "wash dishes"];
renderTodoList();
function renderTodoList() {
  let todolistHtml = "";
  for (let i = 0; i < names.length; i++) {
    const todo = names[i];
    const html = `<p>${todo}</p>`;
    todolistHtml += html;
  }
  console.log(todolistHtml);
  document.querySelector(".js-todo-list").innerHTML = todolistHtml;
}

function addNames() {
  const inputElement = document.querySelector(".js-name-input");
  const name = inputElement.value;
  names.push(name);
  console.log(names);

  inputElement.value = "";
  renderTodoList();
}
