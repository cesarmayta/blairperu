// Datos de productos
const productos = {
    1: {
        nombre: "Camisa Amarilla Clásica",
        categoria: "Formal",
        precio: "S/ 89.90",
        imagen: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/foto_camisa1-Xjxh8wlvJTIrYVKt2JyMgYC2rkY0vb.png",
        descripcion: "Camisa de manga larga en color amarillo mostaza, perfecta para ocasiones formales y casuales. Confeccionada con tela de alta calidad que garantiza comodidad y durabilidad.",
        especificaciones: [
            "Material: 100% Algodón Premium",
            "Manga: Larga",
            "Cierre: Botones",
            "Cuidado: Lavar a mano o máquina a 30°C",
            "Disponible en tallas XS a XXL"
        ]
    },
    2: {
        nombre: "Camisa Gris Oscura",
        categoria: "Casual",
        precio: "S/ 79.90",
        imagen: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/foto_camisa2-tvELw3PRGfOJzc57Hn2q2pVhGzXlT6.png",
        descripcion: "Camisa casual en gris oscuro, ideal para un look relajado pero elegante. Perfecta para combinar con jeans o pantalones chinos.",
        especificaciones: [
            "Material: 95% Algodón, 5% Elastano",
            "Manga: Larga",
            "Cierre: Botones",
            "Cuidado: Lavar a máquina a 40°C",
            "Disponible en tallas XS a XXL"
        ]
    },
    3: {
        nombre: "Camisa Azul Estampada",
        categoria: "Estampado",
        precio: "S/ 99.90",
        imagen: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/foto_camisa3-qFwygYag6NshzAHpP1EDkynZWGaDUK.png",
        descripcion: "Camisa con patrón floral en tonos azul marino y dorado. Un diseño sofisticado que combina estilo y comodidad para cualquier ocasión.",
        especificaciones: [
            "Material: 100% Algodón Premium",
            "Manga: Larga",
            "Patrón: Floral",
            "Cierre: Botones",
            "Cuidado: Lavar a mano a 30°C",
            "Disponible en tallas XS a XXL"
        ]
    }
};

// Filtrado de productos
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const filter = this.getAttribute('data-filter');
        
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        
        document.querySelectorAll('.product-card').forEach(card => {
            if (filter === 'all' || card.getAttribute('data-category') === filter) {
                card.classList.remove('hidden');
            } else {
                card.classList.add('hidden');
            }
        });
    });
});

// Función para ver detalles del producto
function verDetalles(productoId) {
    localStorage.setItem('productoActual', productoId);
    window.location.href = 'producto.html';
}

// Cargar detalles del producto en la página de detalles
window.addEventListener('DOMContentLoaded', function() {
    const productoId = localStorage.getItem('productoActual');
    
    if (productoId && productos[productoId]) {
        const producto = productos[productoId];
        
        document.getElementById('detail-image').src = producto.imagen;
        document.getElementById('detail-name').textContent = producto.nombre;
        document.getElementById('detail-category').textContent = producto.categoria;
        document.getElementById('detail-price').textContent = producto.precio;
        document.getElementById('detail-description').textContent = producto.descripcion;
        document.getElementById('breadcrumb-name').textContent = producto.nombre;
        
        const specsList = document.getElementById('detail-specs');
        specsList.innerHTML = '';
        producto.especificaciones.forEach(spec => {
            const li = document.createElement('li');
            li.textContent = spec;
            specsList.appendChild(li);
        });
    }
});

// Función para realizar pedido
function realizarPedido() {
    const talla = document.getElementById('talla').value;
    const cantidad = document.getElementById('cantidad').value;
    const productoId = localStorage.getItem('productoActual');
    const producto = productos[productoId];
    
    alert(`Pedido registrado:\n\nProducto: ${producto.nombre}\nTalla: ${talla}\nCantidad: ${cantidad}\n\nNos contactaremos pronto para confirmar tu pedido.`);
}