let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(item, price) {
  cart.push({ item, price });
  localStorage.setItem("cart", JSON.stringify(cart));
  alert(`${item} added to cart!`);
}

function renderCartSummary() {
  const cartSummary = document.getElementById("cart-summary");
  if (!cartSummary) return;

  if (cart.length === 0) {
    cartSummary.innerHTML = "<p>Your cart is empty.</p>";
  } else {
    let total = 0;
    let html = "<ul>";
    cart.forEach(({ item, price }, index) => {
      html += `<li>${item} – ₹${price} <button onclick="removeFromCart(${index})">Remove</button></li>`;
      total += price;
    });
    html += `</ul><strong>Total: ₹${total}</strong><br><br>`;
    html += `<button onclick="clearCart()" class="clear-cart-btn">Clear Cart</button>`;
    cartSummary.innerHTML = html;
  }
}

function removeFromCart(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCartSummary();
}

function clearCart() {
  if (confirm("Are you sure you want to clear the cart?")) {
    cart = [];
    localStorage.removeItem("cart");
    renderCartSummary();
  }
}

window.onload = function () {
  renderCartSummary();
};


