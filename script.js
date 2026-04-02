const modelsData = [
    { name: "iPhone X", era: "Era Notch" }, { name: "iPhone Xs", era: "Era Notch" }, { name: "iPhone Xs Max", era: "Era Notch" }, { name: "iPhone XR", era: "Era Notch" },
    { name: "iPhone 11", era: "Era Notch" }, { name: "iPhone 11 Pro", era: "Era Notch" }, { name: "iPhone 11 Pro Max", era: "Era Notch" },
    { name: "iPhone 12 mini", era: "Era 5G" }, { name: "iPhone 12", era: "Era 5G" }, { name: "iPhone 12 Pro", era: "Era 5G" }, { name: "iPhone 12 Pro Max", era: "Era 5G" },
    { name: "iPhone 13 mini", era: "Era 5G" }, { name: "iPhone 13", era: "Era 5G" }, { name: "iPhone 13 Pro", era: "Era 5G" }, { name: "iPhone 13 Pro Max", era: "Era 5G" },
    { name: "iPhone 14", era: "Era Dynamic Island" }, { name: "iPhone 14 Plus", era: "Era Dynamic Island" }, { name: "iPhone 14 Pro", era: "Era Dynamic Island" }, { name: "iPhone 14 Pro Max", era: "Era Dynamic Island" },
    { name: "iPhone 15", era: "Era Dynamic Island" }, { name: "iPhone 15 Plus", era: "Era Dynamic Island" }, { name: "iPhone 15 Pro", era: "Era Dynamic Island" }, { name: "iPhone 15 Pro Max", era: "Era Dynamic Island" },
    { name: "iPhone 16", era: "Era Dynamic Island" }, { name: "iPhone 16 Plus", era: "Era Dynamic Island" }, { name: "iPhone 16 Pro", era: "Era Dynamic Island" }, { name: "iPhone 16 Pro Max", era: "Era Dynamic Island" }
];

const parts = ["Display", "Batteria", "Fotocamera"];
let inventory = [];
let cart = [];

// Icone Immagini Reali (Link pubblici per test)
const partImages = {
    "Display": "https://images.unsplash.com/photo-1591337676887-a217a6970a8a?auto=format&fit=crop&q=80&w=300",
    "Batteria": "https://img.freepik.com/free-photo/lithium-battery-mobile-phone-internal-parts-phone_181624-59641.jpg?t=st=1712015000",
    "Fotocamera": "https://images.unsplash.com/photo-1512499617640-c74ae3a49dd5?auto=format&fit=crop&q=80&w=300"
};

// Generatore listino
modelsData.forEach((item, idx) => {
    parts.forEach(p => {
        let base = p === "Display" ? 110 : (p === "Batteria" ? 40 : 65);
        inventory.push({ 
            id: btoa(item.name + p), 
            model: item.name, 
            era: item.era, 
            part: p, 
            price: base + (idx * 8),
            image: partImages[p] // Assegna l'immagine in base al tipo
        });
    });
});

function renderStore() {
    const grid = document.getElementById('product-grid');
    const search = document.getElementById('searchInput').value.toLowerCase();
    const filter = document.getElementById('partFilter').value;

    const filtered = inventory.filter(i => 
        i.model.toLowerCase().includes(search) && (filter === 'all' || i.part === filter)
    );

    grid.innerHTML = filtered.map(item => `
        <div class="card">
            <div class="card-image-container">
                <img src="${item.image}" alt="${item.model}" class="product-image">
            </div>
            <span class="era-label">${item.era}</span>
            <h3>${item.model}</h3>
            <p>${item.part}</p>
            <span class="price">€ ${item.price.toFixed(2)}</span>
            <button class="btn-add" onclick="addToCart('${item.id}')">Aggiungi</button>
        </div>
    `).join('');
}

function addToCart(id) {
    const product = inventory.find(i => i.id === id);
    const existing = cart.find(c => c.id === id);
    if (existing) { existing.qty++; } else { cart.push({ ...product, qty: 1 }); }
    updateUI();
    document.getElementById('cart-sidebar').classList.add('active');
}

function toggleCart() {
    document.getElementById('cart-sidebar').classList.toggle('active');
}

function updateQty(id, change) {
    const item = cart.find(i => i.id === id);
    if (item) {
        item.qty += change;
        if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
    }
    updateUI();
}

function updateUI() {
    document.getElementById('cart-count').innerText = cart.reduce((s, i) => s + i.qty, 0);
    const list = document.getElementById('cart-items');
    list.innerHTML = cart.map(i => `
        <div class="cart-item-row">
            <img src="${i.image}" class="cart-img-small">
            <div style="flex-grow:1">
                <strong>${i.model}</strong><br><small>${i.part}</small>
                <div style="margin-top:10px">
                    <button onclick="updateQty('${i.id}', -1)" style="width:25px; cursor:pointer;">-</button>
                    <span style="margin:0 10px">${i.qty}</span>
                    <button onclick="updateQty('${i.id}', 1)" style="width:25px; cursor:pointer;">+</button>
                </div>
            </div>
            <div style="font-weight:bold">€ ${(i.price * i.qty).toFixed(2)}</div>
        </div>
    `).join('');
    const total = cart.reduce((s, i) => s + (i.price * i.qty), 0);
    document.getElementById('cart-total').innerText = `€ ${total.toFixed(2)}`;
}

function sendOrder() {
    if(!cart.length) return;
    let msg = "Nuovo ordine Phone in Black:\n\n";
    cart.forEach(i => msg += `✅ ${i.model} - ${i.part} (x${i.qty})\n`);
    msg += `\n*Totale: ${document.getElementById('cart-total').innerText}*`;
    window.open(`https://wa.me/393427191002?text=${encodeURIComponent(msg)}`);
}

renderStore();