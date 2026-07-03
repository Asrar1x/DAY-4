let cart = JSON.parse(localStorage.getItem("cart")) || [];

function renderCart() {
  const container = document.getElementById("cartItems");
  container.innerHTML = "";

  let total = 0;

  cart.forEach((item, index) => {
    total += item.price * item.qty;

    container.innerHTML += `
      <div class="cart-item">
        <div>
          <h3>${item.name}</h3>
          <p>₹${item.price} × ${item.qty}</p>
        </div>

        <div>
          <button onclick="increase(${index})">+</button>
          <button onclick="decrease(${index})">-</button>
          <button onclick="removeItem(${index})">❌</button>
        </div>
      </div>
    `;
  });

  document.getElementById("total").innerText = total;
}

function increase(i) {
  cart[i].qty++;
  save();
}

function decrease(i) {
  cart[i].qty--;
  if (cart[i].qty <= 0) cart.splice(i, 1);
  save();
}

function removeItem(i) {
  cart.splice(i, 1);
  save();
}

function clearCart() {
  cart = [];
  save();
}

function save() {
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

renderCart();