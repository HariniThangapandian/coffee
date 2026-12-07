function updateTotal() {
  const rows = document.querySelectorAll('#cart-items tr');
  let total = 0;
  rows.forEach(row => {
    const qty = parseInt(row.querySelector('.qty').value);
    const price = parseFloat(row.querySelector('.price').textContent);
    total += qty * price;
  });
  document.getElementById('total-price').textContent = total.toFixed(2);
}

// Update total on page load
updateTotal();

// Update total when quantity changes
document.querySelectorAll('.qty').forEach(input => {
  input.addEventListener('input', updateTotal);
});


// =================userview===============

document.getElementById('toggle-dark').addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
});
