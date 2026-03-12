// Subscribe function
function subscribe() {
  const buttonElement = document.querySelector(".js-subscribe-button");
  if (buttonElement.innerText === "Subscribe") {
    buttonElement.innerHTML = "Subscribed";
    buttonElement.classList.add("is-subscribed");
  } else {
    buttonElement.innerHTML = "Subscribe";
    buttonElement.classList.remove("is-subscribed");
  }
}
// Cost calculator
function calculateTotal() {
  const inputElemnt = document.querySelector(".js-cost-input");
  let cost = Number(inputElemnt.value);

  if (cost < 40) {
    cost += 10;
  }
  document.querySelector(".js-total-cost").innerHTML = `$${cost}`;
}
function handleCostKeyDown(event) {
  if (event.key == "Enter") {
    calculateTotal();
  }
}
