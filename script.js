
/* =========================================
   ECOMACET - SCRIPT PRINCIPAL
   Conexión con Node.js + MongoDB
========================================= */

const API_URL = 'http://localhost:3000';

// PRODUCTOS
const products = [
    {
        name: 'Maceta Martina',
        description: 'Maceta clara con flores y nombre personalizado.',
        price: 690,
        image: 'public/img/maceta1.jpg'
    },
    {
        name: 'Maceta Carita feliz',
        description: 'Diseño alegre en terracota para suculentas.',
        price: 590,
        image: 'public/img/maceta2.jpg'
    },
    {
        name: 'Maceta Lucas',
        description: 'Maceta personalizada con diseño especial.',
        price: 650,
        image: 'public/img/maceta3.jpg'
    },
    {
        name: 'Maceta Sofi',
        description: 'Maceta decorativa personalizada.',
        price: 720,
        image: 'public/img/maceta4.jpg'
    }
];

// FORMATO DE PRECIOS URUGUAYOS
function money(value) {
    return new Intl.NumberFormat('es-UY', {
        style: 'currency',
        currency: 'UYU',
        maximumFractionDigits: 0
    }).format(Number(value) || 0);
}

// ESCAPAR TEXTO HTML
function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, char => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    })[char]);
}

// MOSTRAR PRODUCTOS
function renderProducts() {
    const container = document.getElementById('products');

    if (!container) return;

    container.innerHTML = products.map((product, index) => `
        <article class="product-card">
            <img src="${product.image}" alt="${escapeHtml(product.name)}">
            <h3>${escapeHtml(product.name)}</h3>
            <p>${escapeHtml(product.description)}</p>
            <strong>${money(product.price)}</strong>
            <button type="button" class="addProduct" data-index="${index}">
                Elegir maceta
            </button>
        </article>
    `).join('');

    container.querySelectorAll('.addProduct').forEach(button => {
        button.addEventListener('click', () => {
            const product = products[Number(button.dataset.index)];
            const select = document.querySelector('[name="producto"]');

            if (select) {
                select.value = product.name;
            }

            document.getElementById('contacto')?.scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
}

// MENÚ
function setupMenu() {
    const menuBtn = document.getElementById('menuBtn');
    const nav = document.getElementById('nav');

    if (menuBtn && nav) {
        menuBtn.addEventListener('click', () => {
            nav.classList.toggle('open');
        });
    }
}

// ENVIAR PEDIDO A MONGODB
function setupOrderForm() {
    const form = document.getElementById('orderForm');

    if (!form) return;

    form.addEventListener('submit', async event => {
        event.preventDefault();

        const data = new FormData(form);

        const cliente = String(data.get('nombre') || '').trim();
        const producto = String(data.get('producto') || '').trim();
        const mensaje = String(data.get('mensaje') || '').trim();
        const email = String(data.get('email') || '').trim();

        if (!cliente || !producto) {
            alert('Completa tu nombre y el producto.');
            return;
        }

        const encontrado = products.find(p => p.name === producto);

        const pedido = {
            cliente,
            email,
            productos: [{
                nombre: producto,
                detalles: mensaje
            }],
            total: encontrado ? encontrado.price : 0,
            mensaje
        };

        try {
            const response = await fetch(`${API_URL}/api/pedidos`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(pedido)
            });

            const resultado = await response.json();

            if (!response.ok) {
                throw new Error(resultado.mensaje || 'No se pudo guardar el pedido');
            }

            alert('¡Tu pedido fue enviado y guardado correctamente!');
            form.reset();

        } catch (error) {
            console.error('Error al enviar pedido:', error);
            alert('No se pudo enviar el pedido. Comprueba que el servidor esté funcionando.');
        }
    });
}

// ACCESO DE ADMINISTRACIÓN
function setupAdmin() {
    const adminForm = document.getElementById('adminForm');
    const adminPanel = document.getElementById('adminPanel');
    const logoutBtn = document.getElementById('logoutBtn');

    if (!adminForm) return;

    adminForm.addEventListener('submit', async event => {
        event.preventDefault();

        const data = new FormData(adminForm);
        const usuario = String(data.get('usuario') || '').trim();
        const password = String(data.get('password') || '').trim();

        // Acceso de demostración local
        if (usuario === 'admin' && password === 'macetas123') {
            if (adminPanel) adminPanel.hidden = false;

            await renderOrders();
        } else {
            alert('Usuario o contraseña incorrectos.');
        }
    });

    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            if (adminPanel) adminPanel.hidden = true;
        });
    }
}

// MOSTRAR PEDIDOS GUARDADOS EN MONGODB
async function renderOrders() {
    const container = document.getElementById('ordersList');

    if (!container) {
        console.error('No se encontró el elemento ordersList en index.html');
        return;
    }

    container.innerHTML = '<p>Cargando pedidos...</p>';

    try {
        const response = await fetch(`${API_URL}/api/pedidos`);
        const pedidos = await response.json();

        if (!response.ok) {
            throw new Error('No se pudieron consultar los pedidos.');
        }

        if (!Array.isArray(pedidos) || pedidos.length === 0) {
            container.innerHTML = '<p>No hay pedidos registrados.</p>';
            return;
        }

        container.innerHTML = pedidos.map(pedido => `
            <article class="order-card">
                <h3>Pedido de ${escapeHtml(pedido.cliente)}</h3>

                <p><strong>Producto:</strong>
                    ${escapeHtml((pedido.productos || [])
                        .map(p => p.nombre)
                        .join(', '))}
                </p>

                <p><strong>Detalles:</strong>
                    ${escapeHtml((pedido.productos || [])
                        .map(p => p.detalles)
                        .join(', '))}
                </p>

                <p><strong>Total:</strong> ${money(pedido.total)}</p>

                <p><strong>Fecha:</strong>
                    ${pedido.createdAt
                        ? new Date(pedido.createdAt).toLocaleString('es-UY')
                        : 'No disponible'}
                </p>

                <label>Estado del pedido:</label>

                <select class="estadoPedido" data-id="${escapeHtml(pedido._id)}">
                    <option value="Pendiente" ${pedido.estado === 'Pendiente' ? 'selected' : ''}>Pendiente</option>
                    <option value="En preparación" ${pedido.estado === 'En preparación' ? 'selected' : ''}>En preparación</option>
                    <option value="Entregado" ${pedido.estado === 'Entregado' ? 'selected' : ''}>Entregado</option>
                </select>
            </article>
        `).join('');

        container.querySelectorAll('.estadoPedido').forEach(select => {
            select.addEventListener('change', async () => {
                await updateOrderStatus(select.dataset.id, select.value);
            });
        });

    } catch (error) {
        console.error('Error al cargar pedidos:', error);
        container.innerHTML = '<p>Error al conectar con MongoDB. Comprueba el servidor.</p>';
    }
}

// ACTUALIZAR ESTADO EN MONGODB
async function updateOrderStatus(id, estado) {
    try {
        const response = await fetch(`${API_URL}/api/pedidos/${encodeURIComponent(id)}`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ estado })
        });

        const resultado = await response.json();

        if (!response.ok) {
            throw new Error(resultado.mensaje || 'No se pudo actualizar el estado');
        }

        alert('Estado del pedido actualizado correctamente.');
        await renderOrders();

    } catch (error) {
        console.error('Error al actualizar pedido:', error);
        alert('No se pudo actualizar el estado del pedido.');
    }
}

// INICIAR FUNCIONES
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    setupMenu();
    setupOrderForm();
    setupAdmin();
});
