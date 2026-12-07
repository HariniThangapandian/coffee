const orders = JSON.parse(localStorage.getItem("orders")) || [];
const list = document.getElementById("orderList");

if (orders.length === 0) {
  list.innerHTML = "<li>No orders yet ☕</li>";
} else {
  orders.forEach(order => {
    const li = document.createElement("li");
    li.innerText = `${order.coffee} - ₹${order.price} (${order.date})`;
    list.appendChild(li);
  });
}
