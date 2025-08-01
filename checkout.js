// scripts/checkout.js
import { getCart } from 'carrito.js';

document.addEventListener("DOMContentLoaded", () => {
  renderCheckoutCart();

  const form = document.getElementById("form-checkout");
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const cart = getCart();

    const data = {
      items: cart.map(p => ({
        title: p.nombre,
        quantity: p.cantidad,
        unit_price: p.precio
      })),
      payer: {
        name: form.nombre.value,
        email: form.email.value,
        phone: { number: form.telefono.value }
      }
    };

    try {
      const res = await fetch('/api/send-order', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(pedido)
      });
      const resData = await res.json();
      window.location.href = resData.init_point;
    } catch (err) {
      alert("Error al crear preferencia de pago.");
      console.error(err);
    }
  });
});

function renderCheckoutCart() {
  const cart = getCart();
  const list = document.getElementById("summary-items");
  const totalSpan = document.getElementById("summary-total");
  let total = 0;

  list.innerHTML = "";
  cart.forEach(item => {
    const li = document.createElement("li");
    li.className = "flex justify-between mb-2";
    li.innerHTML = `<span>${item.nombre} × ${item.cantidad}</span><span>$${item.precio * item.cantidad}</span>`;
    list.appendChild(li);
    total += item.precio * item.cantidad;
  });

  totalSpan.textContent = total;
}
