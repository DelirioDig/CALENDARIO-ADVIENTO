
/* Calendario de Adviento 2026 — zona horaria: Ciudad de México */

const TZ = 'America/Mexico_City';
const RECIPIENT_KEY = '200909';
const CREATOR_KEY = '3333';
const STORAGE_KEY = 'adviento2026-dias-abiertos';

/* =================================
   CONTENIDO DE LAS 31 SORPRESAS
   EDITA TÍTULO, TEXTO, IMAGEN Y CANCIÓN

   TÍTULO Y TEXTO ADMITEN HTML:
   <p>, <br>, <i>, <b>, <u>, etc.
================================= */

const surprises = [
    {
        day: 1,
        title: "<i>Deseo</i>",
        text: `
            <p>Para comenzar con este calendario, <b>deseo que todos los días contigo sean bonitos</b>. Y que, los días que no sean los mejores, <i>me sigas llamando amor</i>.</p>

            <p>Doy por iniciado este calendario de adviento pidiéndote que leas el poema <i>Te quiero</i>, de Mario Benedetti. En especial, te dedico el siguiente fragmento:</p>

            <p>
            <i>Si te quiero es porque sos<br>
            mi amor mi cómplice y todo<br>
            y en la calle codo a codo<br>
            somos mucho más que dos.</i>
            </p>
        `,
        image: "imagenes/dia-01.jpg"
    },
    {
        day: 2,
        title: "Oye mi amor",
        text: `
            <p>Para hoy: escucha <i>Oye mi amor</i>. Por tú eres todo lo que quiero y todo lo que he soñado.</p>
            <p>Si lees esto por la mañana que tengas un hermoso día.</p>
            <p>Si esto toca tus ojos hermosos por la noche, espero con el alma que tu día haya sido increíble.</p>
        `,
        image: "",
        song: "https://www.youtube.com/embed/iuiepR7HkM4"
    },
    {
        day: 3,
        title: "Día 3",
        text: `
            <p>Aquí va el texto de la tercera sorpresa.</p>
        `,
        image: "imagenes/dia-03.jpg"
    },
    {
        day: 4,
        title: "Día 4",
        text: `
            <p>Aquí va el texto de la cuarta sorpresa.</p>
        `,
        image: "imagenes/dia-04.jpg"
    },
    {
        day: 5,
        title: "Día 5",
        text: `
            <p>Aquí va el texto de la quinta sorpresa.</p>
        `,
        image: "imagenes/dia-05.jpg"
    },
    {
        day: 6,
        title: "Día 6",
        text: `
            <p>Aquí va el texto de la sexta sorpresa.</p>
        `,
        image: "imagenes/dia-06.jpg"
    },
    {
        day: 7,
        title: "Día 7",
        text: `
            <p>Aquí va el texto de la séptima sorpresa.</p>
        `,
        image: "imagenes/dia-07.jpg"
    },
    {
        day: 8,
        title: "Día 8",
        text: `
            <p>Aquí va el texto de la octava sorpresa.</p>
        `,
        image: "imagenes/dia-08.jpg"
    },
    {
        day: 9,
        title: "Día 9",
        text: `
            <p>Aquí va el texto de la novena sorpresa.</p>
        `,
        image: "imagenes/dia-09.jpg"
    },
    {
        day: 10,
        title: "Día 10",
        text: `
            <p>Aquí va el texto de la décima sorpresa.</p>
        `,
        image: "imagenes/dia-10.jpg"
    },
    {
        day: 11,
        title: "Día 11",
        text: `
            <p>Aquí va el texto de la sorpresa del día 11.</p>
        `,
        image: "imagenes/dia-11.jpg"
    },
    {
        day: 12,
        title: "Día 12",
        text: `
            <p>Aquí va el texto de la sorpresa del día 12.</p>
        `,
        image: "imagenes/dia-12.jpg"
    },
    {
        day: 13,
        title: "Día 13",
        text: `
            <p>Aquí va el texto de la sorpresa del día 13.</p>
        `,
        image: "imagenes/dia-13.jpg"
    },
    {
        day: 14,
        title: "Día 14",
        text: `
            <p>Aquí va el texto de la sorpresa del día 14.</p>
        `,
        image: "imagenes/dia-14.jpg"
    },
    {
        day: 15,
        title: "Día 15",
        text: `
            <p>Aquí va el texto de la sorpresa del día 15.</p>
        `,
        image: "imagenes/dia-15.jpg"
    },
    {
        day: 16,
        title: "<i>Primera de las que faltaban</i>",
        text: `
            <p>Este día se cumple un mes de nuestra primera salida, amor. De la primera vez de muchas cosas. Del primer beso. Del primer abrazo, de la primera plática. Ese día empezé a saber de tu compañía, desde ese día ha sido un verdadero placer y privilegio tenerte siempre a mi lado.</p>
            <p>No está de más recordar que ese día comenzé a saber de ti y al mismo tiempo pude ver al amor a los ojos. Te amo con todos mis lunares, amorcito. Así mismo, amo tus lunares. Desde ese día he comenzado a contarlos. Voy perdiendo el número.</p>
        `,
        image: "imagenes/16-nov.jpg"
    },
    {
        day: 17,
        title: "Día 17",
        text: `
            <p>Aquí va el texto de la sorpresa del día 17.</p>
        `,
        image: "imagenes/dia-17.jpg"
    },
    {
        day: 18,
        title: "Día 18",
        text: `
            <p>Aquí va el texto de la sorpresa del día 18.</p>
        `,
        image: "imagenes/dia-18.jpg"
    },
    {
        day: 19,
        title: "Día 19",
        text: `
            <p>Aquí va el texto de la sorpresa del día 19.</p>
        `,
        image: "imagenes/dia-19.jpg"
    },
    {
        day: 20,
        title: "Día 20",
        text: `
            <p>Aquí va el texto de la sorpresa del día 20.</p>
        `,
        image: "imagenes/dia-20.jpg"
    },
    {
        day: 21,
        title: "<i>Besos de azúcar</i>",
        text: `
            <p>Hoy se cumple exactamente un mes de nuestra segunda salida. Del día en que caminamos en la noche, nos tomamos, nos abrazamos, compartimos tiempo, lugares, besos de azúcar, el deseo en común de un <i>golden</i>, como tu lo expresaste. Ese día todos nos veían raro, a mí me importaba más amarnos.</p>
            <p>Hoy te pido que escuches <i>Loco (Tu forma de ser)</i>, de los Auténticos decadentes. Que a mí sí me volvió loco tu forma de ser.</p>
            <p>Aquí la foto, porque nunca estará de más recordar los inicios de esto llamado amor:</p>
        `,
        image: "imagenes/21-nov.jpg"
    },
    {
        day: 22,
        title: "Día 22",
        text: `
            <p>Aquí va el texto de la sorpresa del día 22.</p>
        `,
        image: "imagenes/dia-22.jpg"
    },
    {
        day: 23,
        title: "Día 23",
        text: `
            <p>Aquí va el texto de la sorpresa del día 23.</p>
        `,
        image: "imagenes/dia-23.jpg"
    },
    {
        day: 24,
        title: "Día 24",
        text: `
            <p>Aquí va el texto de la sorpresa del día 24.</p>
        `,
        image: "imagenes/dia-24.jpg"
    },
    {
        day: 25,
        title: "Día 25",
        text: `
            <p>Aquí va el texto de la sorpresa del día 25.</p>
        `,
        image: "imagenes/dia-25.jpg"
    },
    {
        day: 26,
        title: "Día 26",
        text: `
            <p>Aquí va el texto de la sorpresa del día 26.</p>
        `,
        image: "imagenes/dia-26.jpg"
    },
    {
        day: 27,
        title: "Día 27",
        text: `
            <p>Aquí va el texto de la sorpresa del día 27.</p>
        `,
        image: "imagenes/dia-27.jpg"
    },
    {
        day: 28,
        title: "Día 28",
        text: `
            <p>Aquí va el texto de la sorpresa del día 28.</p>
        `,
        image: "imagenes/dia-28.jpg"
    },
    {
        day: 29,
        title: "<i>Tus ojos color sol</i>",
        text: `
            <p>Para hoy, te va una canción que debes escuchar con atención. Revisa la letra. Te adoro, mi sol.</p>
        `,
        image: "imagenes/dia-29.jpg",
       song: "https://www.youtube.com/embed/rRz2VukLLqI"
    },
    {
        day: 30,
        title: "<i>Te amo</i>",
        text: `
            <p>Holaaaaa, mi niño. Espero que cuando leas esto tus ojitos ya hayan sido tocados en su totalidad por el cielo. Este calendario no lo terminé de escribir, puesto que fui un culero contigo, fui una mala persona y no supe valorar el gran niño que eres. Sabes que te amo con todo mi amor y con todas mis pestañas. Sabes que te amo en las mañanas, tardes, noches, en las madrugadas, en las puestas de sol, en los amaneceres. Debes saber que te amo cada hora del día, cada minuto de mis días.</p>
            <p>Hay que aclarar que esto lo escribo sobrio. La borrachera ya se fue a esta hora: 10:57 p. m. del 29/12/2026. No solo te amo cuando hay alcohol en mi cuerpo, te extraño a todas horas, y a todas horas te adoro. A todas horas me nace el deseo de desierte lo mucho que eres para mí y las ganas que tengo de que arreglemos por fin todo.</p>
            <p>El 2027 ya está a horas de llegar, quiero que ese sea nuestro año, de nadie más que nuestro, ese y todos los años que tú quieras, no soportaría quedarme sin ti una vez más. No es una obsesión en la que habitas la que ronda por mi mente, es amor, es un amor muy complejo y hermoso a la ves. Tú eres amor, quiero que seas mi amor, mío y nunca de nadie más.</p>
            <p>TE AMOOOOOOOOOOOOOOOO OSVAAAAAAA, TE AMO CON TODA MI ALMA NIÑOOOO DE MI CIELO, NIÑO DE MIS OJOS, TE AMO Y TE ADORO MI AMOR.</p>
        `,
        image: "imagenes/dia-30.jpg"
    },
    {
        day: 31,
        title: "<i>El año de ambos</i>",
        text: `
            <p>FELIZ AÑO NUEVO, NIÑO DE MI CORAZÓN.</p>
            <p>Ocupo este último día del calendario para desearte todo lo mejor, así estemos juntos o entre nosotros no pase algo, debes saber que te deseo todo lo bonito de la vida, siempre debes tener en cuenta eso, que mis buenos deseos son para ti. Te deseo un año lindo en donde puedas tener y encontrar cosas que te hagan feliz. Te deseo sonrisas. Te deseo los cielos más bonitos.</p>
            <p>Deseo que este año nuevo que se avecina, podamos estar juntos, que mañana 1ero o el 2, ya enero 2027, nos veamos y hablemos sobre nosotros, nuestra situación actual y aclaremos todo lo que nos encamine a una relación bonita. No aceptaré que me ahogues más el corazón. Acepto tu amor, eso sí, le abro la puerta de mi cuerpo. Te acepto cada beso, abrazo, caricia, pestañeo, suspiro, toque, roce. Te acepto cada muestra de amor físico, verbal y no verbal que me quieras otorgar.</p>
            <p>No soy alguien que pueda negarte una conversación, un abrazo, escucharte, no me niego a que me entregues tus palabras. Te quiero a ti debes de tener muy claro que SOLO TE QUIERO A TI. Mis ojos son tuyos. Mi boca te pertenece, mi cuerpo es de tu propiedad. No dejes que la vida me arrastre, ayúdame a volar por ella y entre lo que me tenga preparado. Llévame de la mano, amor. LLévame a lugares que nunca has visitado, hazme sentir amado, has que olvide mi pasado, mis errores, las ocasiones en que me he corrompido.</p>
            <p>FELIZ AÑO NUEVO, AMOR (QUE AÚN NO ES MÍO) DE MI VIDA.</p>
            <p>Que este sea un año de dos. De Osva y David, de David y Osva.</p>
        `,
        image: "imagenes/dia-31.jpg"
    }
];


/* ==========================
   FECHA DE MÉXICO
========================== */

function mexicoDateParts() {
    const parts = new Intl.DateTimeFormat('en-CA', {
        timeZone: TZ,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
    }).formatToParts(new Date());

    const get = t => parts.find(p => p.type === t)?.value;

    return {
        year: Number(get('year')),
        month: Number(get('month')),
        day: Number(get('day'))
    };
}

function dayIsAvailable(day) {
    const d = mexicoDateParts();

    return (
        d.year > 2026 ||
        (d.year === 2026 && d.month === 12 && d.day >= day)
    );
}


/* ==========================
   REGISTRO DE DÍAS ABIERTOS
========================== */

function openedDays() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    } catch {
        return [];
    }
}

function saveOpened(day) {
    const days = openedDays();

    if (!days.includes(day)) {
        days.push(day);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(days));
    }
}


/* ==========================
   SISTEMA DE MODALES
========================== */

function cerrarModal() {
    const modal = document.querySelector('.modal-overlay');

    if (modal) {
        modal.remove();
    }
}

function mostrarAviso(titulo, mensaje, alCerrar = null) {
    cerrarModal();

    const modal = document.createElement('div');
    modal.className = 'modal-overlay';

    modal.innerHTML = `
        <div class="modal-box">
            <h2 class="modal-titulo"></h2>
            <p class="modal-mensaje"></p>

            <div class="modal-buttons">
                <button
                    class="modal-btn modal-btn-primary"
                    id="modalAvisoAceptar"
                    type="button"
                >
                    ACEPTAR
                </button>
            </div>
        </div>
    `;

    modal.querySelector('.modal-titulo').textContent = titulo;
    modal.querySelector('.modal-mensaje').textContent = mensaje;

    document.body.appendChild(modal);

    const boton = modal.querySelector('#modalAvisoAceptar');

    boton.onclick = () => {
        cerrarModal();

        if (typeof alCerrar === 'function') {
            alCerrar();
        }
    };

    modal.addEventListener('keydown', e => {
        if (e.key === 'Escape') {
            cerrarModal();

            if (typeof alCerrar === 'function') {
                alCerrar();
            }
        }
    });
}

function pedirClave(titulo, mensaje, callback) {
    cerrarModal();

    const modal = document.createElement('div');
    modal.className = 'modal-overlay';

    modal.innerHTML = `
        <div class="modal-box">
            <h2 class="modal-titulo"></h2>
            <p class="modal-mensaje"></p>

            <input
                type="password"
                id="modalClave"
                placeholder="Escribe la clave"
                autocomplete="off"
                aria-label="Clave de acceso"
            >

            <div id="modalError" class="modal-error"></div>

            <div class="modal-buttons">
                <button
                    class="modal-btn modal-btn-primary"
                    id="modalAceptar"
                    type="button"
                >
                    ENTRAR
                </button>

                <button
                    class="modal-btn modal-btn-secondary"
                    id="modalCancelar"
                    type="button"
                >
                    CANCELAR
                </button>
            </div>
        </div>
    `;

    modal.querySelector('.modal-titulo').textContent = titulo;
    modal.querySelector('.modal-mensaje').textContent = mensaje;

    document.body.appendChild(modal);

    const input = modal.querySelector('#modalClave');
    const aceptar = modal.querySelector('#modalAceptar');
    const cancelar = modal.querySelector('#modalCancelar');
    const error = modal.querySelector('#modalError');

    input.focus();

    function comprobarClave() {
        const clave = input.value.trim();

        if (!clave) {
            error.textContent = 'ESCRIBE LA CLAVE PARA CONTINUAR.';
            input.focus();
            return;
        }

        cerrarModal();
        callback(clave);
    }

    aceptar.onclick = comprobarClave;
    cancelar.onclick = cerrarModal;

    input.addEventListener('keydown', e => {
        if (e.key === 'Enter') {
            comprobarClave();
        }
    });
}


/* ==========================
   APERTURA DE DÍAS
========================== */

function openDay(day) {
    pedirClave(
        'UNA PUERTA POR ABRIR',
        'Escribe la clave para descubrir tu sorpresa.',
        function (password) {

            if (password === CREATOR_KEY) {
                location.href = `sorpresa.html?dia=${day}&creador=1`;
                return;
            }

            if (password !== RECIPIENT_KEY) {
                mostrarAviso(
                    'CLAVE INCORRECTA',
                    'La clave que ingresaste no es correcta. Inténtalo nuevamente.'
                );
                return;
            }

            if (!dayIsAvailable(day)) {
                mostrarAviso(
                    '¡UPS!',
                    `ESTA SORPRESA SE ABRE EL ${day} DE DICIEMBRE`
                );
                return;
            }

            saveOpened(day);

            location.href = `sorpresa.html?dia=${day}`;
        }
    );
}


/* ==========================
   MOSTRAR CALENDARIO
========================== */

function renderCalendar() {
    const grid = document.getElementById('calendarGrid');

    if (!grid) return;

    const offset = (
        new Date(Date.UTC(2026, 11, 1)).getUTCDay() + 6
    ) % 7;

    for (let i = 0; i < offset; i++) {
        const blank = document.createElement('div');
        blank.className = 'empty-cell';
        grid.appendChild(blank);
    }

    for (let day = 1; day <= 31; day++) {
        const opened = openedDays().includes(day);

        const cell = document.createElement('button');

        cell.type = 'button';

        cell.className = `calendar-cell ${
            opened ? 'opened' : 'unopened'
        }`;

        cell.setAttribute(
            'aria-label',
            `Día ${day}${opened ? ' abierto' : ' aún no abierto'}`
        );

        cell.innerHTML = `
            <span class="number">${day}</span>
            <span
                class="dot ${opened ? 'opened' : 'unopened'}"
                aria-hidden="true"
            ></span>
        `;

        cell.addEventListener('click', () => openDay(day));

        grid.appendChild(cell);
    }
}


/* ==========================
   MOSTRAR SORPRESA
========================== */

function renderSurprise() {
    const content = document.getElementById('surpriseContent');

    if (!content) return;

    const params = new URLSearchParams(location.search);

    const day = Number(params.get('dia'));
    const creator = params.get('creador') === '1';

    if (!day || day < 1 || day > 31) {
        document.getElementById('surpriseTitle').textContent =
            'No se encontró este día';

        return;
    }

    if (!creator && !dayIsAvailable(day)) {
        mostrarAviso(
            '¡UPS!',
            `ESTA SORPRESA SE ABRE EL ${day} DE DICIEMBRE`,
            () => location.replace('calendario.html')
        );

        return;
    }

    const entry = surprises[day - 1];

    document.title = `Día ${day} | Una sorpresa para ti`;

    document.getElementById('surpriseKicker').textContent =
        `DICIEMBRE 2026 · DÍA ${day}`;

    /* TÍTULO Y TEXTO ADMITEN HTML */

    document.getElementById('surpriseTitle').innerHTML =
        entry.title;

    document.getElementById('surpriseText').innerHTML =
        entry.text;


    /* ==========================
       IMAGEN O REPRODUCTOR
    ========================== */

    const img = document.getElementById('surpriseImage');
    const placeholder = document.getElementById('imagePlaceholder');
    const imageFrame = document.getElementById('imageFrame');

    const songPlayer = document.getElementById('songPlayer');
    const songIframe = document.getElementById('songIframe');


    /* MOSTRAR CANCIÓN SI EXISTE */

    if (entry.song) {
        songPlayer.hidden = false;
        songIframe.src = entry.song;
    } else {
        songPlayer.hidden = true;
        songIframe.src = '';
    }


    /* MOSTRAR IMAGEN SI EXISTE */

    if (entry.image) {
        imageFrame.style.display = 'block';

        img.src = entry.image;

        img.onload = () => {
            img.classList.add('visible');
            placeholder.style.display = 'none';
        };

        img.onerror = () => {
            img.classList.remove('visible');
            placeholder.style.display = 'block';
        };

    } else {
        imageFrame.style.display = 'none';

        img.src = '';
        img.classList.remove('visible');

        placeholder.style.display = 'none';
    }


    /* VISTA PREVIA DEL CREADOR */

    if (creator) {
        document.getElementById('creatorNote').hidden = false;
    }
}


/* ==========================
   INICIALIZAR
========================== */

renderCalendar();
renderSurprise();
