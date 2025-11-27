// Funcionalidad para la galería de productos
document.addEventListener('DOMContentLoaded', function() {
    // Filtrado de productos
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryProducts = document.querySelectorAll('.gallery-product');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remover clase active de todos los botones
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Agregar clase active al botón clickeado
            this.classList.add('active');
            
            const filter = this.getAttribute('data-filter');
            
            galleryProducts.forEach(product => {
                if (filter === 'all' || product.getAttribute('data-category') === filter) {
                    product.style.display = 'block';
                    setTimeout(() => {
                        product.style.opacity = '1';
                        product.style.transform = 'scale(1)';
                    }, 100);
                } else {
                    product.style.opacity = '0';
                    product.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        product.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
    
    // Modal de vista rápida
    const quickViewButtons = document.querySelectorAll('.quick-view-btn');
    const quickViewModal = document.getElementById('quick-view-modal');
    const closeModal = document.querySelector('.close-modal');
    
    // Datos de productos para el modal
    const productsData = {
        'zapato-formal': {
            name: 'Zapato Formal Hombre',
            description: 'Elegante zapato de cuero genuino para ocasiones especiales. Fabricado con materiales de primera calidad que garantizan durabilidad y comodidad.',
            price: '$89.99',
            image: 'https://images.unsplash.com/photo-1542280756-74b2f55e73ab?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=870&q=80'
        },
        'zapatillas-deportivas': {
            name: 'Zapatillas Deportivas',
            description: 'Ideales para ejercicio y uso casual diario. Con tecnología de amortiguación avanzada para mayor comodidad durante tus actividades.',
            price: '$65.99',
            image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=898&q=80'
        },
        'botas-cuero': {
            name: 'Botas de Cuero',
            description: 'Duraderas y resistentes para todo tipo de clima. Fabricadas con cuero 100% genuino y suela antideslizante para máxima seguridad.',
            price: '$120.99',
            image: 'https://images.unsplash.com/photo-1529810313689-1a43d8b53e16?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=870&q=80'
        },
        'sandalias-playa': {
            name: 'Sandalias de Playa',
            description: 'Cómodas y frescas para días soleados. Diseño ergonómico que se adapta perfectamente a tu pie para caminatas prolongadas.',
            price: '$35.99',
            image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=880&q=80'
        },
        'mocasines-elegantes': {
            name: 'Mocasines Elegantes',
            description: 'Perfectos para looks casuales y semi-formales. Combinan estilo y comodidad para el uso diario en la oficina o eventos sociales.',
            price: '$75.50',
            image: 'https://images.unsplash.com/photo-1595341888016-a392ef81b7de?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=879&q=80'
        },
        'tennis-urbanos': {
            name: 'Tennis Urbanos',
            description: 'Estilo moderno y comodidad para el día a día. Diseñados para la vida urbana con materiales transpirables y suela flexible.',
            price: '$55.75',
            image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=764&q=80'
        }
    };
    
    quickViewButtons.forEach(button => {
        button.addEventListener('click', function() {
            const productId = this.getAttribute('data-product');
            const productData = productsData[productId];
            
            if (productData) {
                document.getElementById('modal-product-name').textContent = productData.name;
                document.getElementById('modal-product-description').textContent = productData.description;
                document.getElementById('modal-product-price').textContent = productData.price;
                document.getElementById('modal-product-image').src = productData.image;
                document.getElementById('modal-product-image').alt = productData.name;
                
                // Actualizar enlace de compra con el producto específico
                const buyLink = document.querySelector('.modal-buy-btn');
                buyLink.href = `carrito.html?product=${productId}`;
                
                quickViewModal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    });
    
    // Cerrar modal
    closeModal.addEventListener('click', function() {
        quickViewModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
    
    // Cerrar modal al hacer clic fuera
    quickViewModal.addEventListener('click', function(e) {
        if (e.target === quickViewModal) {
            quickViewModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
    
    // Cerrar modal con ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && quickViewModal.classList.contains('active')) {
            quickViewModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
});

// Funcionalidad de búsqueda
const searchInput = document.getElementById('search-input');

searchInput.addEventListener('input', function() {
    const searchTerm = this.value.toLowerCase();
    
    galleryProducts.forEach(product => {
        const productName = product.getAttribute('data-name').toLowerCase();
        const productDescription = product.querySelector('.product-description').textContent.toLowerCase();
        
        if (productName.includes(searchTerm) || productDescription.includes(searchTerm)) {
            product.style.display = 'block';
        } else {
            product.style.display = 'none';
        }
    });
});