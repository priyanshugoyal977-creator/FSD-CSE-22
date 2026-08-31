// console.log("hello");

function verify() {
  let username = document.getElementById("username").value;
  let password = document.getElementById("password").value;

    let result = document.getElementById("result");
    let cont=document.getElementById("container")

  if (username === "goel" && password === "admin123") {
      result.innerHTML = "Success";
      cont.innerHTML = "Success";
    result.className = "success";
  } else {
      result.innerHTML = "Failure";
      cont.innerHTML = "Failure";
    result.className = "failure";
  }
}