
// ========================================
// INFORMACIÓN DE LOS CINCO DÍAS
// ========================================

const days = [

    {
        id: 'viernes',
        number: '04',
        name: 'Viernes',
        emoji: '🎁',
        color: '#bd2145',
        shadow: '#83142e',

        title: '¡Que comiencen las aventuras!',

        description: 'El primer día de nuestra escapada navideña.',

        plans: [
           
            {
                time: 'Tarde',
                icon: '☕',
                title: 'Esperandote estoy',
                description: 'Llegada a Sevilla pero no deshagas las maletas aún.'
            },
            {
                time: 'Noche',
                icon: '🚐',
                title: 'Nos vamos de ruta',
                description: 'Esta noche dormimos en la autocaravana. Camino de Aznalcollar.'
            }
        ],

        photos: [
            'images/nosotras.png'
        ],

        message: '¡Esto solo acaba de empezar!'
    },

    {
        id: 'sabado',
        number: '05',
        name: 'Sábado',
        emoji: '🎄',
        color: '#087f5b',
        shadow: '#04533c',

        title: 'Un sábado lleno de magia',

        description: 'Empezamos el fin de semana con ilusión.',

        plans: [
            {
                time: 'Mañana',
                icon: '🚴',
                title: 'Empezamos con energía',
                description: 'Una carrera para empezar la mañana con energía.'
            },
            {
                time: 'Tarde',
                icon: '🎄',
                title: 'Espíritu navideño',
                description: 'Nos vamos a la sierra a disfrutar del espíritu navideño.'
            },
            {
                time: 'Noche',
                icon: '✨',
                title: 'Una noche para recordar',
                description: 'Fiesta de la castaña en Fuenteheridos.'
            }
        ],

         photos: [
            'images/bici.jpeg',
            'images/castaña.png'
        ],

        message: '¡Que no se nos olvide hacer muchas fotos!'
    },

    {
        id: 'domingo',
        number: '06',
        name: 'Domingo',
        emoji: '☃️',
        color: '#c9367b',
        shadow: '#922352',

        title: 'Domingo de aventuras',

        description: 'Seguimos creando recuerdos juntas.',

        plans: [
            {
                time: 'Mañana',
                icon: '🌞',
                title: 'Amanecer en la naturaleza',
                description: 'Respirar a pleno pulmón la naturaleza en la Peña de Arias Montano.'
            },
            {
                time: 'Tarde',
                icon: '📸',
                title: 'Alájar y su Belén Viviente',
                description: 'Nos perderemos por las calles blancas de Alájar y disfrutaremos de su tradicional Belén Viviente. ¡Villancicos, tradiciones y mucha magia!'
            },
            {
                time: 'Noche',
                icon: '🍽️',
                title: 'Paseo navideño por Aracena',
                description: 'Recorreremos sus plazas y calles, disfrutaremos del ambiente navideño y cenaremos en alguno de sus bares ¿adivinas que se come en Aracena?'
            }
        ],

        photos: [
            'images/almonaster.png',
            'images/arias.png'
        ],

        message: '¡Todavía quedan muchas sorpresas!'
    },

    {
        id: 'lunes',
        number: '07',
        name: 'Lunes',
        emoji: '✨',
        color: '#315fbe',
        shadow: '#1d3e87',

        title: 'Un lunes nada aburrido',

        description: 'Porque los lunes también pueden ser maravillosos.',

        plans: [
            {
                time: 'Mañana',
                icon: '🍵',
                title: 'Un buen comienzo',
                description: 'Desayunar junt@s y de vuelta a Sevilla'
            },
            {
                time: 'Tarde',
                icon: '🎅',
                title: 'Navidad en Sevilla',
                description: 'Disfrutaremos de la Navidad en Sevilla, con luces, mercadillos y mucho ambiente festivo.'
            },
            {
                time: 'Noche',
                icon: '🥂',
                title: 'Escuchamos las tunas...',
                description: 'Clavelito, clavelito, escuchamos las tunas por las calles de Sevilla.'
            }
        ],

        photos: [
            'images/tunas.png',
            'images/navidad.png'
        ],

        message: '¡Aprovechemos cada minuto!'
    },

    {
        id: 'martes',
        number: '08',
        name: 'Martes',
        emoji: '🎅',
        color: '#a36b19',
        shadow: '#70470f',

        title: 'Hasta la próxima aventura',

        description: 'Nuestro último día, pero no nuestro último viaje.',

        plans: [
            {
                time: 'Mañana',
                icon: '🥞',
                title: 'Paseo por Sevilla',
                description: 'Hoy desayunamos churros en nuestro último día y paseamos por las calles de Sevilla.'
            },
            {
                time: 'Tarde',
                icon: '💝',
                title: 'Los últimos momentos',
                description: 'Se acabó nuestro viaje, pero nos llevamos recuerdos inolvidables.'
            }
        ],

        photos: [
            'images/sevilla.png',
            'images/adios.png'
        ],

        message: '¡Ya podemos empezar a pensar en la siguiente!'
    }

];


// ========================================
// ELEMENTOS DEL DOM
// ========================================

const daysGrid = document.querySelector('#days-grid');
const dialog = document.querySelector('#day-dialog');
const dayContent = document.querySelector('#day-content');
const closeDialog = document.querySelector('#close-dialog');


// ========================================
// GENERAR LAS CINCO TARJETAS
// ========================================

function renderCards() {

    daysGrid.innerHTML = days.map(day => `

        <button
            class="day-card"
            type="button"
            data-day="${day.id}"
            style="
                --card-color: ${day.color};
                --card-shadow: ${day.shadow};
            "
            aria-label="Descubrir el plan del ${day.name} ${day.number}"
            aria-haspopup="dialog">

            <span class="day-emoji" aria-hidden="true">
                ${day.emoji}
            </span>

            <span class="day-number">
                ${day.number}
            </span>

            <span class="day-name">
                ${day.name}
            </span>

            <span class="day-month">
                Diciembre
            </span>

            <span class="day-action">
                Abrir regalo ✦
            </span>

        </button>

    `).join('');

}


// ========================================
// ABRIR EL PLAN DE UN DÍA
// ========================================

function openDay(id) {

    const day = days.find(item => item.id === id);

    if (!day) return;
    const photos = Array.isArray(day.photos) ? day.photos : [];

    dialog.style.setProperty('--day-color', day.color);

    dayContent.innerHTML = `

        <header class="dialog-header">

            <span class="dialog-emoji" aria-hidden="true">
                ${day.emoji}
            </span>

            <span class="dialog-date">
                ${day.name} ${day.number} de diciembre
            </span>

            <h2 id="dialog-title">${day.title}</h2>

            <p>${day.description}</p>

        </header>

        <div class="dialog-body">

            <h3>Nuestro plan del día</h3>

            <div class="plan-list">

                ${day.plans.map(plan => `

                    <article class="plan-item">

                        <span class="plan-icon" aria-hidden="true">
                            ${plan.icon}
                        </span>

                        <div>
                            <span class="plan-time">
                                ${plan.time}
                            </span>

                            <h3>${plan.title}</h3>

                            <p>${plan.description}</p>
                        </div>

                    </article>

                `).join('')}

            </div>

            <div class="photo-gallery">

                ${photos.map((photo, index) => `

                    <figure class="photo">

                        <img
                            src="${photo}"
                            alt="Fotografía ${index + 1} del plan del ${day.name}">

                    </figure>

                `).join('')}

            </div>

            <p class="dialog-message">
                ${day.message}
            </p>

        </div>

    `;

    // Mostrar un marcador si todavía no existe la fotografía.

    dayContent.querySelectorAll('img').forEach(img => {

        const showPlaceholder = () => {

            img.parentElement.innerHTML = `
                <div class="photo-placeholder">
                    <span>📷</span>
                    <small>Próximamente: nuestra foto</small>
                </div>
            `;

        };

        if (img.complete && img.naturalWidth === 0) {
            showPlaceholder();
        } else {
            img.addEventListener('error', showPlaceholder, {
                once: true
            });
        }

    });

    dialog.showModal();
    dialog.scrollTop = 0;
    closeDialog.focus();

}


// ========================================
// EVENTOS
// ========================================

daysGrid.addEventListener('click', event => {

    const card = event.target.closest('.day-card');

    if (!card) return;

    openDay(card.dataset.day);

});

closeDialog.addEventListener('click', () => {
    dialog.close();
});

// Cerrar pulsando fuera de la ventana.

dialog.addEventListener('click', event => {

    if (event.target !== dialog) return;

    const rect = dialog.getBoundingClientRect();

    const outside =
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom;

    if (outside) {
        dialog.close();
    }

});


// ========================================
// CREAR NIEVE ANIMADA
// ========================================

function createSnow() {

    const snow = document.querySelector('#snow');

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
    }

    for (let i = 0; i < 35; i++) {

        const flake = document.createElement('span');

        flake.className = 'snowflake';
        flake.textContent = i % 2 === 0 ? '❄' : '•';

        flake.style.left = Math.random() * 100 + '%';

        flake.style.fontSize =
            8 + Math.random() * 17 + 'px';

        flake.style.opacity =
            0.3 + Math.random() * 0.6;

        flake.style.animationDuration =
            7 + Math.random() * 10 + 's';

        flake.style.animationDelay =
            -Math.random() * 15 + 's';

        snow.appendChild(flake);

    }

}


// ========================================
// CREAR LUCES DE NAVIDAD
// ========================================

function createLights() {

    const container = document.querySelector('.christmas-lights');

    const colors = [
        '#ff345a',
        '#ffd23f',
        '#20c997',
        '#5e91ff',
        '#ff70bb'
    ];

    const total = Math.ceil(window.innerWidth / 30);

    for (let i = 0; i < total; i++) {

        const light = document.createElement('span');

        light.className = 'light';

        light.style.setProperty(
            '--light-color',
            colors[i % colors.length]
        );

        light.style.animationDelay =
            Math.random() * 2 + 's';

        container.appendChild(light);

    }

}


// ========================================
// INICIALIZACIÓN
// ========================================

renderCards();
createSnow();
createLights();
