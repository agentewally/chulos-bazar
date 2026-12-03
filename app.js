const API_URL = 'https://script.google.com/macros/s/AKfycbzsXEHvfqnTgCwT4JOrEk-VovCSsyjpiSPJza03Ir9Il8pFf8krwWKsp5NIgM5HSF-7/exec';
let carrito = [];
let productosDisponibles = [];

async function cargarProductos() {
    try {
        const respuesta = await fetch(API_URL);
        productosDisponibles = await respuesta.json();
        renderizarCatalogo();
    } catch (error) {
        console.error('Error al cargar productos:', error);
        document.getElementById('product-list').innerHTML = '<p>Error al cargar el catálogo.</p>';
    }
}

function renderizarCatalogo() {
    const contenedor = document.getElementById('product-list');
    contenedor.innerHTML = '';
    
    if (productosDisponibles.length === 0) {
        contenedor.innerHTML = '<p>No hay productos publicados por ahora.</p>';
        return;
    }

    productosDisponibles.forEach((prod, index) => {
        const tarjeta = document.createElement('div');
        tarjeta.className = 'producto-card';
        tarjeta.innerHTML = `
            <img src="${prod.IMAGEN || 'https://via.placeholder.com/180'}" alt="${prod.ARTÍCULO}">
            <h3>${prod.ARTÍCULO}</h3>
            <p>${prod['MARCA/MODELO'] || ''}</p>
            <p class="precio">$${prod['PRECIO $']}</p>
            <button onclick="agregarAlCarrito(${index})">Agregar al carrito</button>
        `;
        contenedor.appendChild(tarjeta);
    });
}

function agregarAlCarrito(index) {
    const prod = productosDisponibles[index];
    carrito.push(prod);
    actualizarCarrito();
}

function actualizarCarrito() {
    const lista = document.getElementById('cart-items');
    const totalElem = document.getElementById('cart-total');
    const btnCheckout = document.getElementById('checkout-btn');
    
    lista.innerHTML = '';
    let total = 0;

    carrito.forEach((item) => {
        total += Number(item['PRECIO $'] || 0);
        const li = document.createElement('li');
        li.innerHTML = `<span>${item.ARTÍCULO}</span> <span>$${item['PRECIO $']}</span>`;
        lista.appendChild(li);
    });

    totalElem.textContent = `Total: $${total.toFixed(2)}`;
    btnCheckout.disabled = carrito.length === 0;
}

document.getElementById('checkout-btn').addEventListener('click', () => {
    let mensaje = 'Hola, quiero comprar los siguientes artículos de Chulo\'s Bazar:%0A';
    let total = 0;
    carrito.forEach(item => {
        mensaje += `- ${item.ARTÍCULO}: $${item['PRECIO $']}%0A`;
        total += Number(item['PRECIO $'] || 0);
    });
    mensaje += `%0ATotal: $${total.toFixed(2)}`;
    
    const telefono = '525561660362'; 
    window.open(`https://wa.me/${telefono}?text=${mensaje}`, '_blank');
});

cargarProductos();
