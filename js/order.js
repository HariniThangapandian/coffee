let user = JSON.parse(localStorage.getItem("user"));

if (!user) {
  alert("Please login first");
  window.location.href = "login.html";
}

function orderCoffee(name, price) {
  let user = JSON.parse(localStorage.getItem("user"));
  let orders = JSON.parse(localStorage.getItem("orders")) || [];

  user.balance = Number(user.balance);
  price = Number(price);

  if (user.balance < price) {
    alert("Insufficient gift card balance ❌");
    return;
  }

  user.balance -= price;
  user.points += 10;

  orders.push({
    item: name,
    price: price,
    date: new Date().toLocaleString()
  });

  localStorage.setItem("user", JSON.stringify(user));
  localStorage.setItem("orders", JSON.stringify(orders));

  alert(`${name} ordered successfully ☕`);
  location.reload();
}





















function orderCoffee(name, price) {
  let orders = JSON.parse(localStorage.getItem("orders")) || [];

  const newOrder = {
    coffee: name,
    price: price,
    date: new Date().toLocaleString()
  };

  orders.push(newOrder);
  localStorage.setItem("orders", JSON.stringify(orders));

  alert(name + " ordered successfully ☕");
}


