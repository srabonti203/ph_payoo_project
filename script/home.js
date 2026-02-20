const btnWithdraw = document.getElementById("btn-withdraw");
btnWithdraw.addEventListener("click", function () {
  // 1.get the agent num and Validate
  const agentNumber = getInputValue("agent-number");
  if (agentNumber !== "01234567890") {
    alert("Invalid agent number.Enter the number currectly");
    return;
  } else {
    //2. get the current amount,convert to num
    const currentAmount = getBalance();
    // 3.get the withdrawamount, validate,convert to num
    const withdrawAmount = getInputValue("amount");
    if (Number(withdrawAmount) <= 0 || Number(withdrawAmount) > currentAmount) {
      alert("Invalid amount");
      return;
    } else {
      // 4.calculate new balance
      let newBalance = currentAmount - Number(withdrawAmount);
      // 5.get the pin and varify
      const pin = getInputValue("pin");
      // 6.if true:show an alert  then set balance
      if (pin === "1234") {
        setBalance(newBalance);
        alert(
          `Cashout successful from account ${agentNumber} of amount ${withdrawAmount} taka at ${new Date()}`,
        );
        // 1.get the history container
        const transHistory = document.getElementById("trans-history-container");
        // 2.creat new div and set this.innerHTML
        const newHistory = document.createElement("div");
        newHistory.innerHTML = `<div class='p-5 bg-base-200 rounded-2xl'>
        Cashout successful from account ${agentNumber} of amount ${withdrawAmount} taka at ${new Date()}</div>`;
        // 3.appendchild to history cart
        transHistory.appendChild(newHistory);
      } else {
        //7. else: show error then return
        alert("Invalid pin.");
        return;
      }
    }
  }
});
