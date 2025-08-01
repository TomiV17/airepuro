// scripts/tienda.js
import { getCart, addToCart, updateQuantity, removeFromCart } from 'carrito.js';

document.addEventListener("DOMContentLoaded", () => {
  renderCartModal();
});

function renderCartModal() {
  const cart = getCart();
  const contenedor = document.getElementById("cart-modal-body");
  const totalSpan = document.getElementById("cart-total");
  let total = 0;

  contenedor.innerHTML = "";

  cart.forEach(item => {
    const div = document.createElement("div");
    div.className = "flex justify-between items-center mb-4";
    div.innerHTML = `
      <div>
        <p class="font-semibold">${item.nombre}</p>
        <p class="text-sm">$${item.precio} x ${item.cantidad}</p>
      </div>
      <div class="flex items-center gap-2">
        <button onclick="changeQty(${item.id}, -1)" class="text-lg px-2">−</button>
        <span>${item.cantidad}</span>
        <button onclick="changeQty(${item.id}, 1)" class="text-lg px-2">+</button>
        <button onclick="deleteItem(${item.id})" class="text-red-600 px-2">🗑</button>
      </div>
    `;
    contenedor.appendChild(div);
    total += item.precio * item.cantidad;
  });

  totalSpan.textContent = "$" + total;
}

window.changeQty = (id, delta) => {
  updateQuantity(id, delta);
  renderCartModal();
};

window.deleteItem = (id) => {
  removeFromCart(id);
  renderCartModal();
};

window.addToCart = (id, nombre, precio) => {
  addToCart({ id, nombre, precio });
  renderCartModal();
};
