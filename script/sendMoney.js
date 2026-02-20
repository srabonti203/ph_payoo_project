const sendNow = document.getElementById("btn-sendNow");
sendNow.addEventListener("click", function () {
  // 1.get user-acc-no and validate
  const userAccNo = getInputValue("user-acc-number");
  if (userAccNo.length != 11) {
    alert("Invalid account number.");
  } else {
    // 2.get current current amount
    const currentAmount = getBalance();
    // 3.get send amount
    const sendAmount = getInputValue("send-amount");
    // 4.calculate new balance
    let newBalance = currentAmount - Number(sendAmount);
    // 5.get pin and validate
    const pin = getInputValue("send-pin");
    if (pin.length != 4) {
      alert("Enter 4 digit pin.");
      return;
    } else if (pin === "1234") {
      setBalance(newBalance);
      alert(`Money send successfully from ${userAccNo} at ${new Date()}`);
      // 1.get the history container
      const transHistory = document.getElementById("trans-history-container");
      // 2.creat new div and set this.innerHTML
      const newHistory = document.createElement("div");
      newHistory.innerHTML = `<div class='p-5 bg-base-200 rounded-2xl'>
        Money sent successfully from account ${userAccNo} of amount ${sendAmount} taka at ${new Date()}</div>`;
      // 3.appendchild to history cart
      transHistory.appendChild(newHistory);
    } else {
      alert("Invalid pin.");
    }
    // 6.if pin is currect set new balance
  }
});
