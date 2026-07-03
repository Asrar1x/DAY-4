const products = [
  { id: 1, name: "Apple", price: 120, category: "fruits" },
  { id: 2, name: "Banana", price: 60, category: "fruits" },
  { id: 3, name: "Tomato", price: 40, category: "vegetables" },
  { id: 4, name: "Potato", price: 30, category: "vegetables" },
  { id: 5, name: "Milk", price: 55, category: "dairy" },
  { id: 6, name: "Cheese", price: 150, category: "dairy" }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function displayProducts(list) {
  const container = document.getElementById("productList");
  container.innerHTML = "";

  list.forEach(p => {
    container.innerHTML += `
      <div class="card">
        <h3>${p.name}</h3>
        <p>₹${p.price}</p>
        <button onclick="addToCart(${p.id})">Add to Cart</button>
      </div>
    `;
  });
}

function addToCart(id) {
  const product = products.find(p => p.id === id);

  let existing = cart.find(item => item.id === id);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  let count = cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById("cartCount").innerText = count;
}

function filterCategory(cat) {
  if (cat === "all") displayProducts(products);
  else displayProducts(products.filter(p => p.category === cat));
}

document.getElementById("search").addEventListener("input", (e) => {
  let value = e.target.value.toLowerCase();

  let filtered = products.filter(p =>
    p.name.toLowerCase().includes(value)
  );

  displayProducts(filtered);
});

displayProducts(products);
updateCartCount();