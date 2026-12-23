// Product data stored as JavaScript objects

const products = [
  {
    id: 1,
    name: "Headphones",
    price: 999,
    image: "https://placehold.co/300x200?text=Headphones",
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 1499,
    image: "https://placehold.co/300x200?text=Smart+Watch",
  },
  {
    id: 3,
    name: "Keyboard",
    price: 799,
    image: "https://placehold.co/300x200?text=Keyboard",
  },
  {
    id: 4,
    name: "Mouse",
    price: 499,
    image: "https://placehold.co/300x200?text=Mouse",
  },
];

// Shopping cart array

let cart = [];

// Display products dynamically

function displayProducts() {
  const productList = document.getElementById("product-list");

  productList.innerHTML = "";

  products.forEach((product) => {
    productList.innerHTML += `
            <div class="product-card">

                <img src="${product.image}" alt="${product.name}">

                <h3>${product.name}</h3>

                <p>₹${product.price.toLocaleString("en-IN")}</p>

                <button onclick="addToCart(${product.id})">
                    Add to Cart
                </button>

            </div>
        `;
  });
}

// Add product to cart

function addToCart(id) {
  const product = products.find((item) => item.id === id);

  const existingItem = cart.find((item) => item.id === id);

  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
    });
  }

  updateCart();
}

// Increase quantity

function increaseQuantity(id) {
  const item = cart.find((item) => item.id === id);

  if (item) {
    item.quantity++;
  }

  updateCart();
}

// Decrease quantity

function decreaseQuantity(id) {
  const item = cart.find((item) => item.id === id);

  if (item) {
    item.quantity--;

    if (item.quantity <= 0) {
      cart = cart.filter((item) => item.id !== id);
    }
  }

  updateCart();
}

// Remove item from cart

function removeItem(id) {
  cart = cart.filter((item) => item.id !== id);

  updateCart();
}

// Calculate total price

function calculateTotal() {
  return cart.reduce((total, item) => {
    return total + item.price * item.quantity;
  }, 0);
}

// Update cart display

function updateCart() {
  const cartItems = document.getElementById("cart-items");

  const cartCount = document.getElementById("cart-count");

  const cartTotal = document.getElementById("cart-total");

  cartItems.innerHTML = "";

  let count = 0;

  cart.forEach((item) => {
    count += item.quantity;

    cartItems.innerHTML += `

            <div class="cart-item">

                <div>
                    <strong>${item.name}</strong>
                    <p>₹${item.price.toLocaleString("en-IN")}</p>
                </div>

                <div>

                    <button onclick="decreaseQuantity(${item.id})">
                        -
                    </button>

                    ${item.quantity}

                    <button onclick="increaseQuantity(${item.id})">
                        +
                    </button>

                </div>

                <button onclick="removeItem(${item.id})">
                    Remove
                </button>

            </div>

        `;
  });

  if (cart.length === 0) {
    cartItems.innerHTML = "<p>Your cart is empty!</p>";
  }

  cartCount.textContent = count;

  cartTotal.textContent = calculateTotal().toLocaleString("en-IN");
}

// Open checkout modal

function openCheckout() {
  if (cart.length === 0) {
    alert("Your cart is empty!");

    return;
  }

  const modal = document.getElementById("checkout-modal");

  const details = document.getElementById("checkout-details");

  details.innerHTML = "";

  cart.forEach((item) => {
    details.innerHTML += `

            <p>
                ${item.name} × ${item.quantity}
                = ₹${(item.price * item.quantity).toLocaleString("en-IN")}
            </p>

        `;
  });

  document.getElementById("checkout-total").textContent =
    calculateTotal().toLocaleString("en-IN");

  modal.style.display = "flex";
}

// Close checkout modal

function closeCheckout() {
  document.getElementById("checkout-modal").style.display = "none";
}

// Confirm order (practice project only)

function placeOrder() {
  alert("Order placed successfully!");

  cart = [];

  updateCart();

  closeCheckout();
}

// Display products when page loads

displayProducts();

updateCart();
