// scripts/carrito.js
export function getCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
  }
  
  export function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
  }
  
  export function addToCart(product) {
    const cart = getCart();
    const existing = cart.find(p => p.id === product.id);
    if (existing) {
      existing.cantidad += 1;
    } else {
      cart.push({ ...product, cantidad: 1 });
    }
    saveCart(cart);
  }
  
  export function removeFromCart(productId) {
    let cart = getCart();
    cart = cart.filter(p => p.id !== productId);
    saveCart(cart);
  }
  
  export function updateQuantity(productId, delta) {
    const cart = getCart();
    const item = cart.find(p => p.id === productId);
    if (!item) return;
    item.cantidad += delta;
    if (item.cantidad <= 0) {
      removeFromCart(productId);
    } else {
      saveCart(cart);
    }
  }
  