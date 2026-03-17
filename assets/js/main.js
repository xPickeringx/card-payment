document.addEventListener('DOMContentLoaded', () => {
    // --- Referencias a los elementos del DOM ---
    const monthSelect = document.getElementById('exp-month-input');
    const yearSelect = document.getElementById('exp-year-input');
    const cvvInput = document.getElementById('cvv-input');
    const creditCard = document.getElementById('credit-card');
    
    const cardNumberInput = document.getElementById('card-number-input');
    const cardNameInput = document.getElementById('card-name-input');

    const cardNumberDisplay = document.getElementById('card-number-display');
    const cardNameDisplay = document.getElementById('card-name-display');
    const signatureDisplay = document.getElementById('signature-display');
    const expMonthDisplay = document.getElementById('exp-month-display');
    const expYearDisplay = document.getElementById('exp-year-display');
    const cvvDisplay = document.getElementById('cvv-display');
    
    // Seleccionamos los logos de ambas caras de la tarjeta
    const cardLogos = document.querySelectorAll('.visa-logo');

    // --- 1. Llenar los campos de Fecha ---
    
    // Meses (01 - 12)
    for (let i = 1; i <= 12; i++) {
        let month = i < 10 ? `0${i}` : `${i}`;
        let option = document.createElement('option');
        option.value = month;
        option.textContent = month;
        monthSelect.appendChild(option);
    }

    // Años (4 dígitos en la lista, 2 dígitos al seleccionar)
    const currentYearFull = new Date().getFullYear();
    for (let i = 0; i < 20; i++) {
        let year4Digits = currentYearFull + i;
        let year2Digits = year4Digits.toString().slice(-2);
        
        let option = document.createElement('option');
        option.value = year2Digits; 
        option.textContent = year4Digits; 
        yearSelect.appendChild(option);
    }

    // Truco visual para el selector de Años
    yearSelect.addEventListener('focus', function() {
        Array.from(this.options).forEach(opt => {
            if(opt.value) { opt.textContent = "20" + opt.value; }
        });
    });

    const shrinkYearDisplay = function() {
        if(yearSelect.value) {
            yearSelect.options[yearSelect.selectedIndex].textContent = yearSelect.value;
        }
    };

    yearSelect.addEventListener('change', shrinkYearDisplay);
    yearSelect.addEventListener('blur', shrinkYearDisplay);


    // --- 2. Animación de Giro (Flip) de la Tarjeta ---
    cvvInput.addEventListener('focus', () => {
        creditCard.classList.add('is-flipped');
    });

    cvvInput.addEventListener('blur', () => {
        creditCard.classList.remove('is-flipped');
    });


    // --- 3. Actualización en Tiempo Real de los Datos ---

    // Número de tarjeta, Marca y Espaciado (Visa, MC, Amex)
    cardNumberInput.addEventListener('input', (e) => {
        let val = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
        
        // Detectar la marca
        let cardBrand = 'VISA'; // Por defecto
        if (val.match(/^4/)) {
            cardBrand = 'VISA';
        } else if (val.match(/^5[1-5]/) || val.match(/^2[2-7]/)) {
            cardBrand = 'MASTERCARD';
        } else if (val.match(/^3[47]/)) {
            cardBrand = 'AMEX';
        }

        // Actualizar el texto y tamaño de los logos
        cardLogos.forEach(logo => {
            logo.textContent = cardBrand;
            if(cardBrand === 'MASTERCARD') {
                logo.style.fontSize = logo.classList.contains('small') ? '0.55rem' : '0.8rem';
            } else {
                logo.style.fontSize = logo.classList.contains('small') ? '0.7rem' : '1rem';
            }
        });

        // Aplicar formato de espaciado
        let formattedStr = '';
        if (cardBrand === 'AMEX') {
            for (let i = 0; i < val.length; i++) {
                if (i === 4 || i === 10) { formattedStr += ' '; }
                formattedStr += val[i];
            }
            e.target.maxLength = 17; 
            cardNumberDisplay.textContent = formattedStr || '1234  567890  12345';
            cvvInput.maxLength = 4; // AMEX usa 4 dígitos de CVV
        } else {
            for (let i = 0; i < val.length; i++) {
                if (i > 0 && i % 4 === 0) { formattedStr += ' '; }
                formattedStr += val[i];
            }
            e.target.maxLength = 19; 
            cardNumberDisplay.textContent = formattedStr || '1234  5678  9123  4567';
            cvvInput.maxLength = 3; // Estándar de 3 dígitos
        }
        e.target.value = formattedStr;
    });

    // Actualizar Nombre
    cardNameInput.addEventListener('input', (e) => {
        const name = e.target.value || 'JUAN PÉREZ';
        cardNameDisplay.textContent = name;
        signatureDisplay.textContent = name;
    });

    // Actualizar Mes
    monthSelect.addEventListener('change', (e) => {
        expMonthDisplay.textContent = e.target.value;
    });

    // Actualizar Año
    yearSelect.addEventListener('change', (e) => {
        expYearDisplay.textContent = e.target.value;
    });

    // Actualizar CVV
    cvvInput.addEventListener('input', (e) => {
        e.target.value = e.target.value.replace(/[^0-9]/gi, '');
        cvvDisplay.textContent = e.target.value || '123';
    });
});