document.addEventListener('DOMContentLoaded', () => {
    // Referencias a los selects de fecha
    const monthSelect = document.getElementById('exp-month-input');
    const yearSelect = document.getElementById('exp-year-input');

    // --- 1. Llenar los campos de Fecha ---
    
    // Meses (01 - 12)
    for (let i = 1; i <= 12; i++) {
        let month = i < 10 ? `0${i}` : `${i}`;
        let option = document.createElement('option');
        option.value = month;
        option.textContent = month;
        monthSelect.appendChild(option);
    }

    // Años (Próximos 20 años en formato de 2 dígitos)
    const currentYearFull = new Date().getFullYear();

    for (let i = 0; i < 20; i++) {
        let year4Digits = currentYearFull + i;
        let year2Digits = year4Digits.toString().slice(-2);
        
        let option = document.createElement('option');
        // Guardamos el valor en 2 dígitos (ej. "26") pero mostramos 4 dígitos (ej. "2026")
        option.value = year2Digits; 
        option.textContent = year4Digits; 
        yearSelect.appendChild(option);
    }
    // --- Lógica interactiva para el selector de Años ---

    // Al hacer clic/enfocar (abrir la lista), restauramos todos los años a 4 dígitos
    yearSelect.addEventListener('focus', function() {
        Array.from(this.options).forEach(opt => {
            // Ignoramos la opción por defecto "Año" que no tiene value
            if(opt.value) { 
                // Asumimos el siglo 2000 para reconstruir el año
                opt.textContent = "20" + opt.value; 
            }
        });
    });

    // Función para reducir el texto a 2 dígitos
    const shrinkYearDisplay = function() {
        if(yearSelect.value) {
            yearSelect.options[yearSelect.selectedIndex].textContent = yearSelect.value;
        }
    };

    // Al seleccionar una opción o salir del selector, aplicamos la reducción
    yearSelect.addEventListener('change', shrinkYearDisplay);
    yearSelect.addEventListener('blur', shrinkYearDisplay);

    // Actualizamos la tarjeta visualmente (ya usa el value que siempre es de 2 dígitos)
    yearSelect.addEventListener('change', (e) => {
        expYearDisplay.textContent = e.target.value;
    });

    // --- 2. Animación de Giro (Flip) de la Tarjeta ---
    const cvvInput = document.getElementById('cvv-input');
    const creditCard = document.getElementById('credit-card');

    // Girar al enfocar el CVV
    cvvInput.addEventListener('focus', () => {
        creditCard.classList.add('is-flipped');
    });

    // Regresar al quitar el foco del CVV
    cvvInput.addEventListener('blur', () => {
        creditCard.classList.remove('is-flipped');
    });


    // --- 3. Actualización en Tiempo Real de los Datos (Bonus) ---
    const cardNumberInput = document.getElementById('card-number-input');
    const cardNameInput = document.getElementById('card-name-input');

    const cardNumberDisplay = document.getElementById('card-number-display');
    const cardNameDisplay = document.getElementById('card-name-display');
    const signatureDisplay = document.getElementById('signature-display');
    const expMonthDisplay = document.getElementById('exp-month-display');
    const expYearDisplay = document.getElementById('exp-year-display');
    const cvvDisplay = document.getElementById('cvv-display');

    // Formatear el número de tarjeta con espacios cada 4 dígitos
    cardNumberInput.addEventListener('input', (e) => {
        let val = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
        let formattedStr = '';
        for (let i = 0; i < val.length; i++) {
            if (i > 0 && i % 4 === 0) { formattedStr += ' '; }
            formattedStr += val[i];
        }
        e.target.value = formattedStr;
        cardNumberDisplay.textContent = formattedStr || '1234  5678  9123  4567';
    });

    cardNameInput.addEventListener('input', (e) => {
        const name = e.target.value || 'JUAN PÉREZ';
        cardNameDisplay.textContent = name;
        signatureDisplay.textContent = name;
    });

    monthSelect.addEventListener('change', (e) => {
        expMonthDisplay.textContent = e.target.value;
    });

    yearSelect.addEventListener('change', (e) => {
        expYearDisplay.textContent = e.target.value;
    });

    cvvInput.addEventListener('input', (e) => {
        // Solo permitir números
        e.target.value = e.target.value.replace(/[^0-9]/gi, '');
        cvvDisplay.textContent = e.target.value || '123';
    });
});