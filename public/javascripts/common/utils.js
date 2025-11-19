
var showToast = (message, type = "error") => {
  const toastEl = document.getElementById("toastMsg");
  const toastBody = document.getElementById("toastBody");

  // Reset colors based on message type
  toastEl.classList.remove("bg-danger", "bg-success", "bg-warning");
  if (type === "success") {
    toastEl.classList.add("bg-success");
  } else if (type === "warning") {
    toastEl.classList.add("bg-warning");
  } else {
    toastEl.classList.add("bg-danger");
  }

  // Set message text
  toastBody.textContent = message;

  // Initialize and show Bootstrap toast
  const toast = new bootstrap.Toast(toastEl);
  toast.show();
}

// CART FUNCTIONS
function readCart() {
  return JSON.parse(localStorage.getItem('cart') || '[]');
}

function saveCart(cart) {
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  const cart = readCart();
  const totalQty = cart.reduce((sum, item) => sum + (item.qty || 1), 0);

  let badge = document.getElementById("cartCountBadge");
  if (badge) {
    badge.textContent = totalQty;
    badge.style.display = totalQty ? "inline-block" : "none";
  }
}

// ADD PRODUCT TO CART
function addToCart(productId) {

  axios.get('/get/productDetails', {
      params: { id: productId },
      headers: { "Authorization": `Bearer ${sessionStorage.getItem('user_access_token')}` }
  }).then(res => {

    const product = res.data[0];
    if (!product) return;

    let cart = readCart();
    const index = cart.findIndex(p => p.id === product.id);

    if (index >= 0) {
      cart[index].qty += 1;
    } else {
      product.qty = 1;
      cart.push(product);
    }

    saveCart(cart);
    showToast("Added to cart", "success");

  }).catch(err => console.error(err));
}
