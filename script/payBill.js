const payNow = document.getElementById("btn-payBill");
payNow.addEventListener("click", function () {
  // 1.get option
  const payOption = getInputValue("pay-select");
  if (payOption === "Select option") {
    alert("Select an option.");
    return;
  }
  // 2.get biller account number
  const billerAccountNo = getInputValue("biller-account-number");
  if (billerAccountNo.length != 11) {
    alert("Invalid account number.");
  } else {
    // 3.get amount
    const payAmount = getInputValue("pay-amount");
    // 4. calculate new balance
    const currentAmount = getBalance();
    let newBalance = currentAmount - Number(payAmount);
    // 5.get andvalidate pin
    const pin = getInputValue("pay-pin");
    if (pin.length != 4) {
      alert("Enter 4 digit pin.");
    } else if (pin === "1234") {
      setBalance(newBalance);
      alert(
        `Payment successful from ${billerAccountNo} of amount ${payAmount} taka at ${new Date()}`,
      );
      // 1.get the history container
      const transHistory = document.getElementById("trans-history-container");
      // 2.creat new div and set this.innerHTML
      const newHistory = document.createElement("div");
      newHistory.innerHTML = `<div class='p-5 bg-base-200 rounded-2xl'>
        Payment successful from account ${billerAccountNo} of amount ${payAmount} taka at ${new Date()}</div>`;
      // 3.appendchild to history cart
      transHistory.appendChild(newHistory);
    } else {
      alert("Invalid pin.");
    }
  }
});
