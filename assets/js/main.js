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

    // Referencias a las caras de la tarjeta para cambiarles el fondo
    const cardFront = document.querySelector('.card-front');
    const cardBack = document.querySelector('.card-back');

    // Diccionario con los logos reales en formato SVG
    const cardLogosSVG = {
        DEFAULT: `<span style="background: #4a5568; color: white; padding: 2px 10px; border-radius: 4px; font-weight: bold; font-style: italic; font-size: 0.9rem;">CARD</span>`,
        VISA: `<svg width="55" height="18" viewBox="0 0 55 18"><text x="0" y="16" fill="#ffffff" font-family="Arial, sans-serif" font-size="20" font-weight="bold" font-style="italic">VISA</text></svg>`,
        MASTERCARD: `<svg width="45" height="28" viewBox="0 0 45 28"><circle cx="14" cy="14" r="14" fill="#ea001b" opacity="0.9"/><circle cx="31" cy="14" r="14" fill="#f79e1b" opacity="0.9"/></svg>`,
        AMEX: `<svg width="55" height="20" viewBox="0 0 55 20"><rect width="55" height="20" rx="3" fill="#2671B9"/><text x="6" y="14" fill="#ffffff" font-family="Arial, sans-serif" font-size="12" font-weight="bold" font-style="italic">AMEX</text></svg>`
    };

    // Inicializamos las tarjetas con el tema por defecto
    cardFront.classList.add('bg-default');
    cardBack.classList.add('bg-default');
    cardLogos.forEach(logo => logo.innerHTML = cardLogosSVG.DEFAULT);

    // Número de tarjeta, Marca, Logos y Fondos
    cardNumberInput.addEventListener('input', (e) => {
        let val = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
        
        // 1. Detectar la marca
        let cardBrand = 'DEFAULT'; 
        if (val.length > 0) {
            if (val.match(/^4/)) {
                cardBrand = 'VISA';
            } else if (val.match(/^5[1-5]/) || val.match(/^2[2-7]/)) {
                cardBrand = 'MASTERCARD';
            } else if (val.match(/^3[47]/)) {
                cardBrand = 'AMEX';
            }
        }

        // 2. Actualizar el Logo (SVG)
        cardLogos.forEach(logo => {
            logo.innerHTML = cardLogosSVG[cardBrand];
            // Ajustamos el tamaño del logo trasero para que no se vea gigante
            if(logo.classList.contains('small')) {
                logo.style.transform = 'scale(0.7)';
                logo.style.transformOrigin = 'right center';
            }
        });

        // 3. Cambiar el fondo de la tarjeta
        // Primero removemos todos los temas posibles
        cardFront.classList.remove('bg-default', 'bg-visa', 'bg-mastercard', 'bg-amex');
        cardBack.classList.remove('bg-default', 'bg-visa', 'bg-mastercard', 'bg-amex');
        
        // Luego añadimos el tema detectado
        const themeClass = cardBrand === 'DEFAULT' ? 'bg-default' : `bg-${cardBrand.toLowerCase()}`;
        cardFront.classList.add(themeClass);
        cardBack.classList.add(themeClass);

        // 4. Aplicar formato de espaciado y longitudes máximas
        let formattedStr = '';
        if (cardBrand === 'AMEX') {
            for (let i = 0; i < val.length; i++) {
                if (i === 4 || i === 10) { formattedStr += ' '; }
                formattedStr += val[i];
            }
            e.target.maxLength = 17; 
            cardNumberDisplay.textContent = formattedStr || '1234  567890  12345';
            cvvInput.maxLength = 4;
        } else {
            for (let i = 0; i < val.length; i++) {
                if (i > 0 && i % 4 === 0) { formattedStr += ' '; }
                formattedStr += val[i];
            }
            e.target.maxLength = 19; 
            cardNumberDisplay.textContent = formattedStr || '1234  5678  9123  4567';
            cvvInput.maxLength = 3;
        }
        e.target.value = formattedStr;
    });

    // --- Actualizar Nombre (Validación: Solo Letras y Mayúsculas) ---
    cardNameInput.addEventListener('input', (e) => {
        // 1. Expresión regular: Reemplaza cualquier cosa que NO sea letra (a-z, A-Z)
        // letras con acentos (áéíóúÁÉÍÓÚ), la letra ñ/Ñ o un espacio (\s)
        let cleanName = e.target.value.replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑ\s]/g, '');
        
        // 2. Convertir todo a mayúsculas automáticamente
        cleanName = cleanName.toUpperCase();
        
        // 3. Devolver el texto limpio al input del formulario
        e.target.value = cleanName;

        // 4. Mostrar en la tarjeta visual. Si está vacío, mostrar el texto por defecto.
        const displayName = cleanName || 'JUAN PÉREZ';
        cardNameDisplay.textContent = displayName;
        signatureDisplay.textContent = displayName;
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