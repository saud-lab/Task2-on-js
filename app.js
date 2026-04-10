var email = document.getElementById("Email")
var password = document.getElementById("Password")

var userObj = [];

function reDirect() {
  var status = localStorage.getItem("login");
  console.log(status)
  if (status==true) {
    window.location.href = "./Dashboard.html";
  }
}

reDirect();

function login() {
  if (email.value == "") {
    Toastify({
      text: "please enter your email",
      className: "error",
      position: "center",
      gravity: "bottom",
      style: {
        background: "linear-gradient(to right, red,blue)",
      },
    }).showToast();
  } else if (password.value == "") {
    Toastify({
      text: "please enter password",
      className: "error",
      position: "center",
      gravity: "bottom",
      style: {
        background: "linear-gradient(to right, red,blue)",
      },
    }).showToast();
  } else {
    var existUser = false;
    var selectedIndex = "";
    for (var i = 0; i < userObj.length; i++) {
      if (userObj[i].email == email.value) {
        existUser = true;
        selectedIndex = i;
        break;
      }
    }

    if (existUser == true) {
      console.log(userObj[selectedIndex]);
      if (userObj[selectedIndex].password == password.value) {
        localStorage.setItem("login", true);
        localStorage.setItem("email", email.value);
        localStorage.setItem("name", userObj[selectedIndex].name);

        Toastify({
          text: "login successfuly",
          className: "error",
          position: "center",
          gravity: "bottom",
          style: {
            background: "linear-gradient(to right, green,green)",
          },
        }).showToast();
        setTimeout(() => {
          window.location.href = "./Dashboard.html";
        }, 1000);
      } else {
        Toastify({
          text: "invalid password",
          className: "error",
          position: "center",
          gravity: "bottom",
          style: {
            background: "linear-gradient(to right, red,blue)",
          },
        }).showToast();
      }
    } else {
      Toastify({
        text: "user not regsister please signup",
        className: "error",
        position: "center",
        gravity: "bottom",
        style: {
          background: "linear-gradient(to right, red,blue)",
        },
      }).showToast();
    }
  }
}

function setData() {
  var userData = localStorage.getItem("users");
  userObj = JSON.parse(userData) || [];
  console.log(userData);
  console.log(userObj);
}
setData();