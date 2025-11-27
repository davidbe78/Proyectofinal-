// =============================================
// FUNCIONALIDAD DEL FORMULARIO DE COMPRA CON FIREBASE
// =============================================
document.addEventListener('DOMContentLoaded', function() {
    console.log('DEBUG - Inicializando funcionalidades...');
    
    // Solo manejar el formulario si existe en esta página
    const purchaseForm = document.getElementById('purchase-form');
    if (purchaseForm) {
        console.log('DEBUG - Formulario de compra encontrado, configurando con Firebase...');
        
        // Reemplazar el event listener del formulario
        purchaseForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            console.log('DEBUG - Formulario de compra enviado');
            
            const productSelect = document.getElementById('product-select');
            const quantityInput = document.getElementById('product-quantity');
            const sizeOptions = document.querySelectorAll('.size-option');
            
            // Validar que se haya seleccionado un producto
            if (!productSelect || productSelect.value === "") {
                alert("Por favor selecciona un producto");
                return;
            }
            
            // Obtener talla seleccionada
            let selectedSize = '40';
            sizeOptions.forEach(option => {
                if (option.classList.contains('selected')) {
                    selectedSize = option.getAttribute('data-size');
                }
            });
            
            const selectedProduct = productSelect.options[productSelect.selectedIndex];
            const productName = selectedProduct ? selectedProduct.text.split(' - ')[0] : '';
            
            try {
                // Mostrar loading
                const submitBtn = document.querySelector('.submit-purchase-btn');
                const originalText = submitBtn.innerHTML;
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Procesando...';
                submitBtn.disabled = true;
                
                // Obtener datos del formulario
                const formData = getFormData(selectedSize, selectedProduct, quantityInput);
                
                // Guardar en Firebase
                const orderId = await saveOrderToFirebase(formData);
                
                console.log('✅ Orden guardada en Firebase:', orderId);
                
                // Actualizar y mostrar modal de confirmación
                updateConfirmationModal(formData.order.productName, orderId);
                showConfirmationModal();
                
                // Limpiar formulario
                resetForm();
                
                // Restaurar botón
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                
            } catch (error) {
                console.error('❌ Error al guardar en Firebase:', error);
                alert('Error al procesar la compra. Por favor intenta nuevamente.');
                
                // Restaurar botón en caso de error
                const submitBtn = document.querySelector('.submit-purchase-btn');
                submitBtn.innerHTML = '<i class="fas fa-check"></i> Confirmar Compra';
                submitBtn.disabled = false;
            }
        });
    }

    // Configurar botones del modal de confirmación
    setupConfirmationModalButtons();
});

// Función para obtener datos del formulario
function getFormData(selectedSize, selectedProduct, quantityInput) {
    const unitPrice = parseFloat(selectedProduct.getAttribute('data-price')) || 0;
    const quantity = parseInt(quantityInput.value) || 1;
    
    return {
        customer: {
            name: document.getElementById('customer-name').value,
            email: document.getElementById('customer-email').value,
            phone: document.getElementById('customer-phone').value,
            address: document.getElementById('shipping-address').value
        },
        order: {
            productId: selectedProduct.value,
            productName: selectedProduct.text.split(' - ')[0],
            size: selectedSize,
            quantity: quantity,
            unitPrice: unitPrice,
            totalPrice: unitPrice * quantity
        },
        payment: {
            method: document.querySelector('input[name="payment-method"]:checked').value
        },
        timestamp: new Date().toISOString(),
        status: 'pending'
    };
}

// Función para guardar en Firebase
async function saveOrderToFirebase(orderData) {
    try {
        // Generar ID único para la orden
        const orderId = 'ORD-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
        
        // Guardar en Firestore
        await db.collection('orders').doc(orderId).set({
            ...orderData,
            orderId: orderId,
            createdAt: firebase.firestore.FieldValue.serverTimestamp()
        });
        
        console.log('✅ Orden guardada en Firebase con ID:', orderId);
        return orderId;
        
    } catch (error) {
        console.error('❌ Error guardando en Firebase:', error);
        throw error;
    }
}

// Función para mostrar modal de confirmación
function showConfirmationModal() {
    const confirmationModal = document.getElementById('purchase-confirmation');
    if (confirmationModal) {
        confirmationModal.style.display = 'flex';
    }
}

// Función para limpiar formulario
function resetForm() {
    const form = document.getElementById('purchase-form');
    if (form) {
        form.reset();
        
        // Resetear talla a la predeterminada
        const sizeOptions = document.querySelectorAll('.size-option');
        sizeOptions.forEach(opt => opt.classList.remove('selected'));
        if (sizeOptions[0]) {
            sizeOptions[0].classList.add('selected');
        }
        
        // Actualizar precios a cero
        const unitPriceElement = document.getElementById('unit-price');
        const totalPriceElement = document.getElementById('total-price');
        if (unitPriceElement) unitPriceElement.textContent = '$0.00';
        if (totalPriceElement) totalPriceElement.textContent = '$0.00';
    }
}

// Función para actualizar el modal de confirmación
function updateConfirmationModal(productName, orderId) {
    const elements = {
        customerName: document.getElementById('confirmation-customer-name'),
        customerEmail: document.getElementById('confirmation-customer-email'),
        customerAddress: document.getElementById('confirmation-customer-address'),
        customerPhone: document.getElementById('confirmation-customer-phone'),
        product: document.getElementById('confirmation-product'),
        size: document.getElementById('confirmation-size'),
        quantity: document.getElementById('confirmation-quantity'),
        payment: document.getElementById('confirmation-payment'),
        total: document.getElementById('confirmation-total')
    };

    // Obtener valores del formulario
    const formData = {
        customerName: document.getElementById('customer-name')?.value || 'No proporcionado',
        customerEmail: document.getElementById('customer-email')?.value || 'No proporcionado',
        customerAddress: document.getElementById('shipping-address')?.value || 'No proporcionado',
        customerPhone: document.getElementById('customer-phone')?.value || 'No proporcionado',
        paymentMethod: document.querySelector('input[name="payment-method"]:checked')?.value || 'No seleccionado',
        totalPrice: document.getElementById('total-price')?.textContent || '$0.00'
    };

    // Actualizar modal
    if (elements.customerName) elements.customerName.textContent = formData.customerName;
    if (elements.customerEmail) elements.customerEmail.textContent = formData.customerEmail;
    if (elements.customerAddress) elements.customerAddress.textContent = formData.customerAddress;
    if (elements.customerPhone) elements.customerPhone.textContent = formData.customerPhone;
    if (elements.product) elements.product.textContent = productName;
    if (elements.size) elements.size.textContent = document.querySelector('.size-option.selected')?.getAttribute('data-size') || '40';
    if (elements.quantity) elements.quantity.textContent = document.getElementById('product-quantity')?.value || '1';
    if (elements.payment) elements.payment.textContent = formData.paymentMethod;
    if (elements.total) elements.total.textContent = formData.totalPrice;
    
    // Agregar número de orden al modal si quieres mostrarlo
    console.log('Número de orden:', orderId);
}