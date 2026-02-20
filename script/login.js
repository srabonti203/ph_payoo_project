const btnLogin = document.getElementById("btn-login");
btnLogin.addEventListener("click", function () {
  const mobileNumber = document.getElementById("mobile-number");
  let mobileNumberValue = mobileNumber.value;
  console.log(mobileNumberValue);
  const pin4 = document.getElementById("pin");
  let pinValue = pin4.value;
  console.log(pinValue);
  if (mobileNumberValue == "01234567890" && pinValue == "1234") {
    alert("login successful");
    window.location.assign("/home.html");
  } else {
    alert("invalid mobile or pin");
  }
});
