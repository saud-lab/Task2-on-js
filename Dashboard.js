var userEmail = document.getElementById("useremail");

function setUserEmail() {
  // localStorage.getItem(key)
  var email = localStorage.getItem("email");
  console.log(email);
  userEmail.innerText = email;

  if (email == null) {
    window.location.href="./login.html"
  }
}

function logout(){
    localStorage.clear()
    window.location.href="./index.html"

}
setUserEmail();