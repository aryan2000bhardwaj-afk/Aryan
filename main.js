const CART_KEY = "aura_cart";

function loadCart() {
  try {
    const raw = localStorage.getItem(CART_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function updateCartBadge() {
  const cart = loadCart();
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  const badge = document.getElementById("cartCount");
  if (badge) badge.textContent = count;
}

function addToCart(id, name, price) {
  const cart = loadCart();
  const existing = cart.find((item) => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id, name, price: Number(price), qty: 1 });
  }
  saveCart(cart);
  updateCartBadge();
  alert(name + " added to cart.");
}
function removeFromCart(id) {
  let cart = loadCart();
  cart = cart.filter((item) => item.id !== id); // keep everything except this item[web:73]
  saveCart(cart);
  updateCartBadge();
  renderCartSummary();
}


function renderCartSummary() {
  const container = document.getElementById("cartItems");
  const totalLabel = document.getElementById("cartTotalLabel");
  if (!container || !totalLabel) return;

  const cart = loadCart();
  if (cart.length === 0) {
    container.textContent = "Your cart is empty.";
    totalLabel.textContent = "Total: ₹0";
    return;
  }

  container.innerHTML = "";
  let total = 0;

  cart.forEach((item) => {
    const line = document.createElement("div");
    line.className = "cart-line";

    const info = document.createElement("span");
    info.textContent =
      item.name + " × " + item.qty + " – ₹" + (item.price * item.qty);

    const removeBtn = document.createElement("button");
    removeBtn.textContent = "Remove";
    removeBtn.className = "remove-btn";
    removeBtn.addEventListener("click", () => {
      removeFromCart(item.id);
    });

    line.appendChild(info);
    line.appendChild(removeBtn);
    container.appendChild(line);

    total += item.price * item.qty;
  });

  totalLabel.textContent = "Total: ₹" + total.toLocaleString();
}


document.addEventListener("DOMContentLoaded", function () {
  updateCartBadge();
  renderCartSummary();

  document.querySelectorAll(".add-to-cart").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-id");
      const name = btn.getAttribute("data-name");
      const price = btn.getAttribute("data-price");
      if (id && name && price) addToCart(id, name, price);
    });
  });

  const detailBtn = document.getElementById("detailAddToCart");
  if (detailBtn) {
    detailBtn.addEventListener("click", () => {
      const id = detailBtn.getAttribute("data-id");
      const name = detailBtn.getAttribute("data-name");
      const price = detailBtn.getAttribute("data-price");
      if (id && name && price) addToCart(id, name, price);
    });
  }

  const checkoutBtn = document.getElementById("checkoutBtn");
  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", () => {
      const cart = loadCart();
      if (!cart.length) {
        alert("Your cart is empty.");
        return;
      }
      alert("Demo checkout only. Integrate real payments later.");
    });
  }

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");
      document.querySelectorAll("#productList .art-card").forEach((card) => {
        const cat = card.getAttribute("data-category");
        card.style.display =
          filter === "all" || filter === cat ? "" : "none";
      });
    });
  });

  const searchBtn = document.getElementById("searchBtn");
  const searchInput = document.getElementById("searchInput");
  if (searchBtn && searchInput) {
    searchBtn.addEventListener("click", () => {
      const q = searchInput.value.trim();
      if (q) {
        window.location.href = "products.html?search=" + encodeURIComponent(q);
      } else {
        window.location.href = "products.html";
      }
    });
  }

  const newsletterForm = document.getElementById("newsletterForm");
  const newsletterEmail = document.getElementById("newsletterEmail");
  if (newsletterForm && newsletterEmail) {
    newsletterForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (newsletterEmail.value.trim()) {
        alert("Thank you for subscribing, " + newsletterEmail.value + "!");
        newsletterEmail.value = "";
      } else {
        alert("Please enter a valid email.");
      }
    });
  }

  const modal = document.getElementById("imageModal");
  const modalImg = document.getElementById("modalImage");
  const modalClose = document.querySelector(".image-modal-close");
  const modalBackdrop = document.querySelector(".image-modal-backdrop");

  function openModal(src) {
    if (!modal || !modalImg) return;
    modalImg.src = src;
    modal.style.display = "flex";
  }

  function closeModal() {
    if (!modal || !modalImg) return;
    modal.style.display = "none";
    modalImg.src = "";
  }

  document.querySelectorAll("img[data-large]").forEach((img) => {
    img.style.cursor = "zoom-in";
    img.addEventListener("click", (e) => {
      const largeSrc = img.getAttribute("data-large") || img.src;
      openModal(largeSrc);
      e.preventDefault();
    });
  });

  if (modalClose) modalClose.addEventListener("click", closeModal);
  if (modalBackdrop) modalBackdrop.addEventListener("click", closeModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });
});