const addMoney = document.getElementById("btn-addMoney");
addMoney.addEventListener("click", function () {
  // 1.get bank
  const bankName = getInputValue("add-select");
  if (bankName === "Select bank") {
    alert("Select a bank.");
    return;
  }
  // 2.get bank account number
  const accountNo = getInputValue("bank-account-number");
  if (accountNo.length != 11) {
    alert("Invalid account number.");
  } else {
    // 3.get amount
    const addAmount = getInputValue("add-amount");
    // 4. calculate new balance
    const currentAmount = getBalance();
    let newBalance = currentAmount + Number(addAmount);
    // 5.get andvalidate pin
    const pin = getInputValue("add-pin");
    if (pin.length != 4) {
      alert("Enter 4 digit pin.");
    } else if (pin === "1234") {
      setBalance(newBalance);
      alert(`Money added successfully from ${accountNo} at ${new Date()}`);
      // 1.get the history container
      const transHistory = document.getElementById("trans-history-container");
      // 2.creat new div and set this.innerHTML
      const newHistory = document.createElement("div");
      newHistory.innerHTML = `<div class='p-5 bg-base-200 rounded-2xl'>
        Money added successfully to account ${accountNo} of amount ${addAmount} taka at ${new Date()}</div>`;
      // 3.appendchild to history cart
      transHistory.appendChild(newHistory);
    } else {
      alert("Invalid pin.");
    }
  }
});
