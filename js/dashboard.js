
// ==============reward====================
const user = JSON.parse(localStorage.getItem("user"));

if (user) {
  document.getElementById("userName").innerText = user.name;
  document.getElementById("points").innerText = user.points;
  document.getElementById("balance").innerText = user.balance;
}


let points = 120;
let balance = 500;

function addPoints() {
  points += 10;
  document.getElementById("points").innerText = points;
}

function reloadCard() {
  balance += 200;
  document.getElementById("balance").innerText = balance;
}

function orderDrink() {
  alert("Your drink has been added to the pickup queue ☕");
}


// ==================login removed==================
function logout() {
  localStorage.removeItem("loggedIn");
  window.location.href = "login.html";
}

// ==============loadusername===============



if (user && user.name) {
  document.getElementById("userName").innerText = user.name;
}



// =============points=================


document.getElementById("pointsText").innerText =
  `You have ${user.points} reward points.`;

document.getElementById("balanceText").innerText =
  `Balance: ₹${user.balance}`;





if (!user) {
    window.location.href = "login.html";
}

document.getElementById("pointsText").innerText =
    `You have ${user.points} reward points.`;

document.getElementById("balanceText").innerText =
    `Balance: ${user.balance}`;









 