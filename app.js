/*
 * 0. AUTHENTICATION HANDLER
 * This must run first to handle the page transition
 */
document.getElementById('signupForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Hide auth screen and show main app
    document.getElementById('authScreen').style.display = 'none';
    document.getElementById('mainApp').style.display = 'block';
    
    // Trigger initial display after reveal
    refreshDisplay();
    
    console.log("User successfully entered dashboard.");
});

/**
 * 1. THE DATA (Original Code)
 */
const allProducts = [
    { id: 1, name: "Green & White Gift Bag", price: 0.49, img: "photo1.jpg", cat: "Paper" },
    { id: 2, name: "Plastic Sealed Bag", price: 0.09, img: "photo2.jpg", cat: "Plastic" },
    { id: 3, name: "Bakery Handle Box", price: 0.50, img: "photo3.jpg", cat: "Paper" },
    { id: 4, name: "Waterproof Frosted Bag", price: 0.06, img: "photo4.jpg", cat: "Plastic" },
    { id: 5, name: "Luxury Jewelry Bag", price: 0.29, img: "photo5.jpg", cat: "Paper" },
    { id: 6, name: "Eco Kraft Mailer", price: 0.12, img: "photo6.jpg", cat: "Eco" },
    { id: 7, name: "Corrugated Shipping Box", price: 1.20, img: "photo7.jpg", cat: "Box" },
    { id: 8, name: "Premium Cardboard Sleeve", price: 0.75, img: "photo8.jpg", cat: "Box" },
    { id: 9, name: "Biodegradable Pouch", price: 0.18, img: "photo9.jpg", cat: "Eco" }
];

let selectedItems = [];

/**
 * 2. REFRESH DISPLAY
 */
function refreshDisplay() {
    const grid = document.getElementById('productGrid');
    if(!grid) return; // Guard if called before app reveals

    const input = document.getElementById('searchInput').value;
    const pattern = new RegExp(input, 'i');

    const results = allProducts.filter(p => pattern.test(p.name) || pattern.test(p.cat));

    grid.innerHTML = results.map(p => `
        <div class="col-md-6 col-xl-4">
            <div class="card product-card p-3">
                <div class="img-container">
                    <img src="${p.img}" alt="product" onerror="this.src='https://via.placeholder.com/200?text=PackSource'">
                </div>
                <div class="card-body d-flex flex-column px-0 pb-0">
                    <span class="badge bg-light text-muted mb-2 align-self-start">${p.cat}</span>
                    <h6 class="fw-bold mb-1">${p.name}</h6>
                    <h5 class="fw-bold mb-3" style="color:#ff6a00;">$${p.price.toFixed(2)}</h5>
                    <button class="btn-orange mt-auto" onclick="addToOrder(${p.id})">Select Item</button>
                </div>
            </div>
        </div>
    `).join('');
}

/**
 * 3. ADD TO ORDER
 */
function addToOrder(id) {
    const item = allProducts.find(p => p.id === id);
    selectedItems.push(item);
    updateSidebar();
}

/**
 * 4. UPDATE SIDEBAR & CALCULATE TOTAL
 */
function updateSidebar() {
    const sidebar = document.getElementById('orderSidebar');
    const listContainer = document.getElementById('itemList');
    const totalDisplay = document.getElementById('orderTotal');

    if (selectedItems.length > 0) {
        sidebar.classList.remove('d-none');
    }

    listContainer.innerHTML = selectedItems.map(item => `
        <div class="selected-item-row">
            <span class="item-name">${item.name}</span>
            <span class="item-price">$${item.price.toFixed(2)}</span>
        </div>
    `).join('');

    const total = selectedItems.reduce((sum, item) => sum + item.price, 0);
    totalDisplay.innerText = `$${total.toFixed(2)}`;
}

/**
 * 5. CONFIRM ORDER
 */
function confirmOrder() {
    if (selectedItems.length === 0) return;
    const total = selectedItems.reduce((sum, item) => sum + item.price, 0);
    alert(`Order Confirmed!\nTotal Items: ${selectedItems.length}\nTotal Value: $${total.toFixed(2)}`);
    clearData();
}

/**
 * 6. CLEAR DATA
 */
function clearData() {
    selectedItems = [];
    document.getElementById('itemList').innerHTML = "";
    document.getElementById('orderSidebar').classList.add('d-none');
}