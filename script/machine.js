// get input values
function getInputValue(id) {
  const input = document.getElementById(id);
  let inputValue = input.value;
  return inputValue;
}

// get current balance
function getBalance() {
  const getBalanceElement = document.getElementById("balance");
  let balance = getBalanceElement.innerText;
  return Number(balance);
}

// set new balance
function setBalance(value) {
  const getBalanceElement = document.getElementById("balance");
  getBalanceElement.innerText = value;
}
// hide all show only function
function showOnly(id) {
  // console.log("show only was clicked");
  const addMoney = document.getElementById("add-money");
  addMoney.classList.add("hidden");
  const cashOut = document.getElementById("cashout");
  cashOut.classList.add("hidden");
  const transferMoney = document.getElementById("send-money");
  transferMoney.classList.add("hidden");
  const getBonus = document.getElementById("get-bonus");
  getBonus.classList.add("hidden");
  const payBill = document.getElementById("pay-bill");
  payBill.classList.add("hidden");
  const transaction = document.getElementById("trans-history");
  transaction.classList.add("hidden");

  const selected = document.getElementById(id);
  selected.classList.remove("hidden");
}
