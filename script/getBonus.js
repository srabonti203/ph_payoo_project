const btnBonus = document.getElementById("btn-bonus");
btnBonus.addEventListener("click", function () {
  const currentBalance = getBalance();
  let newBalance = currentBalance + 5000;
  setBalance(newBalance);
  const accNo = getInputValue("user-acc-number");
  alert(`coupon balance added successfully to ${accNo} at ${new Date()}`);
  // 1.get the history container
  const transHistory = document.getElementById("trans-history-container");
  // 2.creat new div and set this.innerHTML
  const newHistory = document.createElement("div");
  newHistory.innerHTML = `<div class='p-5 bg-base-200 rounded-2xl'>
        Money added successfully to account ${accNo} of amount 5000 taka at ${new Date()}</div>`;
  // 3.appendchild to history cart
  transHistory.appendChild(newHistory);
});
