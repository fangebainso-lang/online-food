const foodItems = [
    { id: 1, name: "Pizza", price: 10, image: "https://images.unsplash.com/photo-1548365328-9f547fb0953c" },
    { id: 2, name: "Burger", price: 8, image: "https://images.unsplash.com/photo-1550547660-d9450f859349" },
    { id: 3, name: "Pasta", price: 12, image: "https://images.unsplash.com/photo-1525755662778-989d0524087e" },
    { id: 4, name: "Fries", price: 5, image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877" }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function displayFood() {
    const container = document.getElementById("food-container");
    container.innerHTML = "";

    foodItems.forEach(item => {
        container.innerHTML += `
            <div class="food-card">
                <img src="${item.image}" alt="${item.name}">
                <h3>${item.name}</h3>
                <p>$${item.price}</p>
                <button onclick="addToCart(${item.id})">Add to Cart</button>
            </div>
        `;
    });
}

function addToCart(id) {
    const item = foodItems.find(food => food.id === id);
    cart.push(item);
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCart();
}

function updateCart() {
    const cartItems = document.getElementById("cart-items");
    const cartCount = document.getElementById("cart-count");
    const totalPrice = document.getElementById("total-price");

    cartItems.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;
        cartItems.innerHTML += `
            <p>
                ${item.name} - $${item.price}
                <button onclick="removeItem(${index})">X</button>
            </p>
        `;
    });

    cartCount.textContent = cart.length;
    totalPrice.textContent = total;
}

function removeItem(index) {
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCart();
}

function checkout() {
    alert("Order placed successfully!");
    cart = [];
    localStorage.removeItem("cart");
    updateCart();
}

function scrollToMenu() {
    document.getElementById("menu").scrollIntoView({ behavior: "smooth" });
}

displayFood();
updateCart();
