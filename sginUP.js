var userName = document.getElementById("Name")
var userEmail = document.getElementById("Email")
var userPassword = document.getElementById("Password")

var userObj = [];

 function signUp(){

  if (userName.value == "") {
    Toastify({
      text: "please enter your user name",
      className: "error",
      position: "right",
      gravity: "top",
      style: {
        background: "linear-gradient(to right, red,purple)",
      },
    }).showToast();
}else if (userEmail.value == ""){
    Toastify({
  text: "Enter correct Email",
  className: "error",
 gravity: "top",
 position: "right",

  style: {
    background: "linear-gradient(to right,red,purple)",
  }
}).showToast();

}else if (userPassword.value == ""){
    Toastify({
  text: "Kindly enter password",
  className: "error",
 gravity: "top",
 position: "right",

  style: {
    background: "linear-gradient(to right,red,purple)",
  }
}).showToast();

}else{
    var existUser = false;
    var selectedIndex = ""
    for(i = 0; i<userObj.length; i++){
        if(userObj[i].email == userEmail.value)
            existUser = true;
           selectedIndex = i
           break
    }
}

if (existUser == true) {
      Toastify({
  text: "Email already Exist ",
  className: "error",
 gravity: "top",
 position: "right",

  style: {
    background: "linear-gradient(to right,red,purple)",
  }
}).showToast();
}
else {
    userObj.push({
        name: userName.value,
        email: userEmail.value,
        password: userPassword.value
    })
      Toastify({
  text: "User successFully enter",
  className: "error",
 gravity: "top",
 position: "right",

  style: {
    background: "linear-gradient(to right,red,purple)",
  }
}).showToast();
localStorage.setItem("users" , JSON.stringify(userObj))
setTimeout(() => {
    window.location.href = "./index.html "
}, 1000);
}

}

function setData() {
  var userData = localStorage.getItem("users");
  userObj = JSON.parse(userData) || [];
  console.log(userData);
  console.log(userObj);
}
setData();