const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyOr5lj3dVidG9xV3NxXjr_RRwo-cDDQS86x9Mp6wAbx4ZBt-HsPY9lOzfmRsWFkXu3/exec'; // Pega aquí tu URL de Apps Script
let cart = [];
let products = [];

async function loadProducts() {
    try {
        const response = await fetch(SCRIPT_URL);
        products = await response.json();
        renderCatalog();
    } catch (error) {
        console.error('Error al cargar productos:', error);
        document.getElementById('product-list').innerHTML = '<p>Error al cargar el catálogo.</p>';
    }
}

function renderCatalog() {
    const container = document.getElementById('product-list');
    if (products.length === 0) {
        container.innerHTML = '<p>No hay productos disponibles por ahora.</p>';
        return;
    }
    container.innerHTML = products.map((item, index) => `
        <div class="producto-card">
            <img src="${item.IMAGEN || 'https://via.placeholder.com/150'}" alt="${item.ARTÍCULO}">
            <div>
                <h3>${item.ARTÍCULO}</h3>
                <p>${item['MARCA/MODELO'] || ''}</p>
                <p class="precio">$${item['PRECIO $']}</p>
            </div>
            <button onclick="addToCart(${index})">Agregar al carrito</button>
        </div>
    `).join('');
}

function addToCart(index) {
    const product = products[index];
    cart.push(product);
    updateCart();
}

function updateCart() {
    const cartItemsList = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    const checkoutBtn = document.getElementById('checkout-btn');

    cartItemsList.innerHTML = cart.map(item => `
        <li><span>${item.ARTÍCULO}</span> <span>$${item['PRECIO $']}</span></li>
    `).join('');

    const total = cart.reduce((sum, item) => sum + Number(item['PRECIO $'] || 0), 0);
    cartTotal.textContent = `Total: $${total.toFixed(2)}`;

    checkoutBtn.disabled = cart.length === 0;
}

document.getElementById('checkout-btn').addEventListener('click', () => {
    let message = '¡Hola! Me interesa comprar los siguientes artículos de Chulo\'s Bazar:%0A';
    cart.forEach(item => {
        message += `- ${item.ARTÍCULO} ($${item['PRECIO $']})%0A`;
    });
    const total = cart.reduce((sum, item) => sum + Number(item['PRECIO $'] || 0), 0);
    message += `%0ATotal: $${total.toFixed(2)}`;

    // Reemplaza con tu número de teléfono en formato internacional (ej. 521XXXXXXXXXX)
    const phone = '525561660362'; 
    window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
});

loadProducts();
