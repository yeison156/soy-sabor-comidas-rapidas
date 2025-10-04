// Array para almacenar los productos del carrito
let carrito = [];

// Función para agregar producto al carrito
function agregarProducto(nombre, precio) {
    // Verificar si el producto ya existe en el carrito
    const productoExistente = carrito.find(item => item.nombre === nombre);
    
    if (productoExistente) {
        productoExistente.cantidad++;
    } else {
        carrito.push({
            nombre: nombre,
            precio: precio,
            cantidad: 1
        });
    }
    
    actualizarCarrito();
    mostrarNotificacion(`${nombre} agregado al carrito`);
}

// Función para eliminar producto del carrito
function eliminarProducto(nombre) {
    carrito = carrito.filter(item => item.nombre !== nombre);
    actualizarCarrito();
}

// Función para actualizar la visualización del carrito
function actualizarCarrito() {
    const carritoItems = document.getElementById('carritoItems');
    const itemsCount = document.getElementById('itemsCount');
    const totalPrecio = document.getElementById('totalPrecio');
    
    // Limpiar el contenido actual
    carritoItems.innerHTML = '';
    
    if (carrito.length === 0) {
        carritoItems.innerHTML = '<p class="carrito-vacio">No hay productos aún</p>';
        itemsCount.textContent = '0 items';
        totalPrecio.textContent = '$0';
        return;
    }
    
    // Calcular total de items
    const totalItems = carrito.reduce((sum, item) => sum + item.cantidad, 0);
    itemsCount.textContent = `${totalItems} ${totalItems === 1 ? 'item' : 'items'}`;
    
    // Mostrar cada producto en el carrito
    carrito.forEach(item => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'carrito-item';
        itemDiv.innerHTML = `
            <div class="item-info">
                <h4>${item.nombre}</h4>
                <p class="item-precio">$${item.precio.toLocaleString()} x ${item.cantidad}</p>
            </div>
            <button class="btn-eliminar" onclick="eliminarProducto('${item.nombre}')">
                Eliminar
            </button>
        `;
        carritoItems.appendChild(itemDiv);
    });
    
    // Calcular y mostrar el total
    const total = carrito.reduce((sum, item) => sum + (item.precio * item.cantidad), 0);
    totalPrecio.textContent = `$${total.toLocaleString()}`;
}

// Función para finalizar la orden
function finalizarOrden() {
    if (carrito.length === 0) {
        alert('Tu carrito está vacío. Agrega productos para continuar.');
        return;
    }
    
    const total = carrito.reduce((sum, item) => sum + (item.precio * item.cantidad), 0);
    const totalItems = carrito.reduce((sum, item) => sum + item.cantidad, 0);
    
    let mensaje = '🍔 RESUMEN DE TU ORDEN\n\n';
    carrito.forEach(item => {
        mensaje += `${item.nombre} x${item.cantidad} - $${(item.precio * item.cantidad).toLocaleString()}\n`;
    });
    mensaje += `\n━━━━━━━━━━━━━━━━━━━\n`;
    mensaje += `TOTAL: $${total.toLocaleString()}\n`;
    mensaje += `(${totalItems} ${totalItems === 1 ? 'producto' : 'productos'})\n\n`;
    mensaje += '¿Deseas confirmar tu orden?';
    
    if (confirm(mensaje)) {
        alert('¡Gracias por tu orden! Nos pondremos en contacto contigo pronto. 🎉');
        carrito = [];
        actualizarCarrito();
    }
}

// Función para mostrar notificación
function mostrarNotificacion(mensaje) {
    // Crear elemento de notificación
    const notificacion = document.createElement('div');
    notificacion.textContent = mensaje;
    notificacion.style.cssText = `
        position: fixed;
        top: 100px;
        right: 2rem;
        background-color: #ff3333;
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(255, 51, 51, 0.5);
        z-index: 10000;
        animation: slideIn 0.3s ease-out;
    `;
    
    document.body.appendChild(notificacion);
    
    // Eliminar notificación después de 2 segundos
    setTimeout(() => {
        notificacion.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => {
            document.body.removeChild(notificacion);
        }, 300);
    }, 2000);
}

// Agregar animaciones CSS dinámicamente
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Inicializar carrito al cargar la página
document.addEventListener('DOMContentLoaded', () => {
    actualizarCarrito();
});

// Modal Domicilio
document.getElementById('btnDomicilio').addEventListener('click', function(e) {
    e.preventDefault();
    document.getElementById('modalDomicilio').style.display = 'flex';
});
document.getElementById('closeDomicilio').addEventListener('click', function() {
    document.getElementById('modalDomicilio').style.display = 'none';
});
window.onclick = function(event) {
    const modal = document.getElementById('modalDomicilio');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
};