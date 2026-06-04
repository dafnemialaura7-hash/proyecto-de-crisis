document.addEventListener('DOMContentLoaded', function() {
    
    // ========== FUNCIONALIDAD DE MODALES ==========
    const modalButtons = document.querySelectorAll('.btn-abrir-modal');
    const modals = document.querySelectorAll('.modal');
    const closeButtons = document.querySelectorAll('.modal-close');
    
    // Abrir modal
    modalButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation();
            const modalId = this.getAttribute('data-modal');
            const modal = document.getElementById(modalId);
            if (modal) {
                modal.style.display = 'block';
                document.body.style.overflow = 'hidden';
            }
        });
    });
    
    // Cerrar con X
    closeButtons.forEach(button => {
        button.addEventListener('click', function() {
            const modal = this.closest('.modal');
            if (modal) {
                modal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        });
    });
    
    // Cerrar haciendo clic fuera
    modals.forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                this.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        });
    });
    
    // Cerrar con ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            modals.forEach(modal => {
                if (modal.style.display === 'block') {
                    modal.style.display = 'none';
                    document.body.style.overflow = 'auto';
                }
            });
        }
    });
    
    // ========== FUNCIÓN PARA AGREGAR PRODUCTO DINÁMICO ==========
    function agregarProducto() {
        const foodGrid = document.querySelector('.food-grid');
        if (foodGrid) {
            const newItem = document.createElement('div');
            newItem.className = 'food-item';
            newItem.innerHTML = `
                <input type="text" placeholder="Producto" value="Nuevo Producto">
                <input type="number" placeholder="Precio anterior" value="0">
                <input type="number" placeholder="Precio actual" value="0">
                <input type="number" placeholder="Cantidad mensual" value="1">
                <button class="btn-remove-product" onclick="this.closest('.food-item').remove()">
                    <i class="fas fa-trash"></i> Eliminar
                </button>
            `;
            foodGrid.appendChild(newItem);
            
            // Agregar evento al nuevo botón eliminar
            const removeBtn = newItem.querySelector('.btn-remove-product');
            if (removeBtn) {
                removeBtn.addEventListener('click', function() {
                    this.closest('.food-item').remove();
                });
            }
        }
    }
    
    // Agregar botón para añadir productos si no existe
    const modalFood = document.getElementById('modalFood');
    if (modalFood && !modalFood.querySelector('.btn-add-product')) {
        const modalBody = modalFood.querySelector('.modal-body');
        const buttonGroup = modalBody.querySelector('.button-group');
        
        const addButton = document.createElement('button');
        addButton.className = 'btn-add-product';
        addButton.innerHTML = '<i class="fas fa-plus-circle"></i> Agregar otro producto';
        addButton.onclick = agregarProducto;
        
        modalBody.insertBefore(addButton, buttonGroup);
    }
    
    // ========== ESCENARIO B: ALIMENTOS (9+ productos) ==========
    const btnFood = document.getElementById('btnFood');
    if (btnFood) {
        btnFood.addEventListener('click', function() {
            let items = document.querySelectorAll('#modalFood .food-item');
            let gastoAnterior = 0;
            let gastoActual = 0;
            let productos = [];
            
            items.forEach(item => {
                let inputs = item.querySelectorAll('input');
                if (inputs.length >= 4) {
                    let nombre = inputs[0].value || 'Producto';
                    let precioAnt = parseFloat(inputs[1].value);
                    let precioAct = parseFloat(inputs[2].value);
                    let cantidad = parseFloat(inputs[3].value);
                    
                    if (!isNaN(precioAnt) && !isNaN(precioAct) && !isNaN(cantidad) && cantidad > 0) {
                        let anterior = precioAnt * cantidad;
                        let actual = precioAct * cantidad;
                        gastoAnterior += anterior;
                        gastoActual += actual;
                        
                        let incremento = ((precioAct - precioAnt) / precioAnt) * 100;
                        productos.push({
                            nombre: nombre,
                            anterior: precioAnt,
                            actual: precioAct,
                            cantidad: cantidad,
                            gastoAnt: anterior,
                            gastoAct: actual,
                            incremento: incremento
                        });
                    }
                }
            });
            
            let diferencia = gastoActual - gastoAnterior;
            let porcentaje = gastoAnterior > 0 ? (diferencia / gastoAnterior) * 100 : 0;
            
            // Crear tabla de resultados detallada
            let resultadoHTML = `
                <div style="margin-bottom: 15px;">
                    <strong>💰 RESUMEN GENERAL</strong><br>
                    Gasto anterior: <strong style="color: #e74c3c;">${gastoAnterior.toFixed(2)} Bs</strong><br>
                    Gasto actual: <strong style="color: #27ae60;">${gastoActual.toFixed(2)} Bs</strong><br>
                    Diferencia: <strong>${diferencia > 0 ? '+' : ''}${diferencia.toFixed(2)} Bs</strong> (${porcentaje > 0 ? '+' : ''}${porcentaje.toFixed(2)}%)
                </div>
                <div style="overflow-x: auto;">
                    <table style="width: 100%; border-collapse: collapse; font-size: 0.75rem;">
                        <thead>
                            <tr><th style="text-align: left; padding: 8px; background: #e9ecef;">Producto</th>
                            <th style="text-align: center; padding: 8px; background: #e9ecef;">Antes (Bs)</th>
                            <th style="text-align: center; padding: 8px; background: #e9ecef;">Ahora (Bs)</th>
                            <th style="text-align: center; padding: 8px; background: #e9ecef;">Cantidad</th>
                            <th style="text-align: center; padding: 8px; background: #e9ecef;">Incremento</th>
                            <th style="text-align: center; padding: 8px; background: #e9ecef;">Diferencia</th>
                        </tr>
                        </thead>
                        <tbody>
            `;
            
            productos.forEach(p => {
                let diferenciaProd = p.gastoAct - p.gastoAnt;
                resultadoHTML += `
                    <tr style="border-bottom: 1px solid #dee2e6;">
                        <td style="padding: 8px; text-align: left;"><strong>${p.nombre}</strong></td>
                        <td style="padding: 8px; text-align: center;">${p.anterior}</td>
                        <td style="padding: 8px; text-align: center;">${p.actual}</td>
                        <td style="padding: 8px; text-align: center;">${p.cantidad}</td>
                        <td style="padding: 8px; text-align: center; color: ${p.incremento > 0 ? '#e74c3c' : '#27ae60'};">${p.incremento > 0 ? '+' : ''}${p.incremento.toFixed(1)}%</td>
                        <td style="padding: 8px; text-align: center; color: ${diferenciaProd > 0 ? '#e74c3c' : '#27ae60'};">${diferenciaProd > 0 ? '+' : ''}${diferenciaProd.toFixed(2)} Bs</td>
                    </tr>
                `;
            });
            
            resultadoHTML += `
                        </tbody>
                    </table>
                </div>
            `;
            
            mostrarResultado('resultFood', resultadoHTML, diferencia > 0 ? 'alerta' : '');
        });
    }
    
    const clearFood = document.getElementById('clearFood');
    if (clearFood) {
        clearFood.addEventListener('click', function() {
            let inputs = document.querySelectorAll('#modalFood .food-item input');
            inputs.forEach(input => input.value = '');
            
            // Resetear valores por defecto
            let defaultValues = [
                ['Arroz', '8', '11', '10'],
                ['Papa', '7', '10', '8'],
                ['Aceite', '12', '18', '4'],
                ['Carne de Res', '35', '48', '5'],
                ['Leche', '6', '9', '15'],
                ['Huevos', '5', '8', '30'],
                ['Pan', '3', '5', '20'],
                ['Tomate', '6', '9', '6'],
                ['Cebolla', '5', '7', '5']
            ];
            
            let items = document.querySelectorAll('#modalFood .food-item');
            items.forEach((item, index) => {
                if (index < defaultValues.length) {
                    let inputs = item.querySelectorAll('input');
                    if (inputs.length >= 4) {
                        inputs[0].value = defaultValues[index][0];
                        inputs[1].value = defaultValues[index][1];
                        inputs[2].value = defaultValues[index][2];
                        inputs[3].value = defaultValues[index][3];
                    }
                }
            });
            
            mostrarResultado('resultFood', 'Complete los datos y presione Calcular', '');
        });
    }
    
    // ========== RESTO DE LOS ESCENARIOS (A, C, D, E, F) ==========
    // Mantener los mismos códigos que ya tenías para los otros escenarios
    // ... (código de carburantes, transporte, presupuesto, rumor, poder adquisitivo)
    
    // ========== FUNCIÓN AUXILIAR ==========
    function mostrarResultado(elementId, mensaje, tipo) {
        const elemento = document.getElementById(elementId);
        if (elemento) {
            elemento.innerHTML = `<strong>📊 Resultado:</strong><br>${mensaje}`;
            elemento.classList.remove('alerta', 'critico');
            if (tipo === 'alerta') elemento.classList.add('alerta');
            if (tipo === 'critico') elemento.classList.add('critico');
        }
    }
    
});