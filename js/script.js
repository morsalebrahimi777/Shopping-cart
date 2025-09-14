
const products = [
  { id: 1, name: 'Apple', price: 1.20, image:"img/photo_2025-09-11_13-24-21.jpg" },
  { id: 2, name: 'milk', price: 3.00, image: "img/photo_2025-09-11_13-25-00.jpg" },
  { id: 3, name: 'Egg', price: 2.32, image:  "img/photo_2025-09-11_13-25-06.jpg" },
  { id: 4, name: 'Banana', price: 1.50, image: "img/photo_2025-09-11_13-24-55.jpg" },
  { id: 5, name: 'Cheese', price: 3.20, image: "img/photo_2025-09-11_13-25-14.jpg" },
  { id: 6, name: 'Bread', price: 2.75, image:  "img/photo_2025-09-11_13-25-20.jpg" },
  { id: 7, name: 'coffee', price: 5.75, image:  "img/photo_2025-09-12_22-35-14.jpg" },
  { id: 8, name: 'Juice', price: 3.75, image: "img/photo_2025-09-12_22-35-06.jpg"},

];

const productsListEl = document.getElementById('productsList');
const cartItemsEl = document.getElementById('cartItems');
const cartTotalEl = document.getElementById('cartTotal');
const searchInput = document.getElementById('searchInput');
const toastEl = document.getElementById('toast');

const STORAGE_KEY = 'shoppingCart_v1';
let cart = loadCartFromStorage();

const renderProducts = (filter = '') => {
  const html = products
    .filter(p => p.name.includes(filter))
    .map(p => `
      <article class="product-card" data-id="${p.id}">
        <img src="${p.image}" alt="${p.name}" />
        <h3>${p.name}</h3>
        <div class="price">$${p.price.toFixed(2)}</div>
        <button class="btn add-to-cart" data-id="${p.id}">Add to cart </button>
      </article>
    `).join('');
  productsListEl.innerHTML = html || '<p>No products received.</p>';
};

const renderCart = () => {
  if (!cart.length) {
    cartItemsEl.innerHTML = '<p>Shapping cart is empty</p>';
    cartTotalEl.textContent = 'Total:0.00$';
    return;
  }
  const itemsHtml = cart.map(item => `
    <div class="cart-item" data-id="${item.id}">
      <div class="meta">
        <div class="name">${item.name}</div>
        <div class="price"> Proce:$${item.price.toFixed(2)} — Plural: $${(item.price * item.quantity).toFixed(2)}</div>
      </div>
      <div class="qty-controls">
        <button class="btn small btn-decrease" data-id="${item.id}">−</button>
        <div class="qty">${item.quantity}</div>
        <button class="btn small btn-increase" data-id="${item.id}">+</button>
        <button class="btn ghost btn-remove" data-id="${item.id}"><Delete:/button>
      </div>
    </div>
  `).join('');
  cartItemsEl.innerHTML = itemsHtml;
  const total = cart.reduce((acc, it) => acc + it.price * it.quantity, 0);
  cartTotalEl.textContent = `Total:$${total.toFixed(2)}`
};
 

function saveCartToStorage() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
}
function loadCartFromStorage() {
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : [];
}
const showToast = (msg) => {
  toastEl.textContent = msg;
  toastEl.style.opacity = '1';
  setTimeout(() => toastEl.style.opacity = '0', 1500);
};


const addToCart = (id) => {
  const product = products.find(p => p.id === id);
  if (!product) return;
  const existing = cart.find(c => c.id === id);
  if (existing) existing.quantity++;
  else cart.push({ ...product, quantity: 1 });
  saveCartToStorage();
  renderCart();
  showToast(`${product.name} Added.`);
};
const increaseQty = (id) => {
  const item = cart.find(c => c.id === id);
  if (item) item.quantity++;
  saveCartToStorage();
  renderCart();
};
const decreaseQty = (id) => {
  const item = cart.find(c => c.id === id);
  if (!item) return;
  item.quantity--;
  if (item.quantity <= 0) cart = cart.filter(c => c.id !== id);
  saveCartToStorage();
  renderCart();
};
const removeFromCart = (id) => {
  cart = cart.filter(c => c.id !== id);
  saveCartToStorage();
  renderCart();
};
const clearCart = () => {
  cart = [];
  saveCartToStorage();
  renderCart();
  showToast('Shopping cart is empty.');
};

document.addEventListener('click', e => {
  const id = Number(e.target.dataset.id);
  if (e.target.classList.contains('add-to-cart')) addToCart(id);
  if (e.target.classList.contains('btn-increase')) increaseQty(id);
  if (e.target.classList.contains('btn-decrease')) decreaseQty(id);
  if (e.target.classList.contains('btn-remove')) removeFromCart(id);
  if (e.target.id === 'clearCartBtn') clearCart();
});
searchInput.addEventListener("input", e => {
  renderProducts(e.target.value);});


renderProducts();
renderCart();