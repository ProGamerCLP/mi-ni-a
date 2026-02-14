// ========== CONFIGURACIÓN ==========
const textoParaEscribir = [
    "Gemita de mi corazón, hermosa mía.",
    "Eres lo más lindo que me ha llegado este año,",
    "eres lo más lindo que me llegó en la vida.",
    "Eres el mejor regalo que me pudo haber llegado de cumpleaños.",
    "Agradezco mucho que seas esa mujer tan bonita y tan imponente.",
    "Quiero que sepas que tú en este momento eres todo para mí,",
    "que yo por ti doy la vida entera...",
    "y contigo quiero casarme en algún futuro."
];

// CARPETA DE RECURSOS
const CARPETA_RECURSOS = "recuerdos/";

// LISTA COMPLETA DE GIFS
const misGifs = [
    "200.gif",
    "2734403_4918b.gif",
    "abrazocor.gif",
    "amorss.gif",
    "beshitos.gif",
    "corazonlamb.gif",
    "corazonlatir.gif",
    "corazonmini.gif",
    "girito.gif",
    "hug.gif",
    "icegif-807.gif",
    "kiss-kissing.gif",
    "loves.gif",
    "rescate.gif",
    "rosas.gif",
    "yesyes.gif"
];

// LISTA DE FOTOS
const misFotos = [
    "eresperfecta.png",
    "insegura.png",
    "miatardecer.png",
    "pasajero.png",
    "pensandoconamor.png",
    "porllegar.png",
    "quesitepienso.png"
];

// MENSAJES PARA LOS GIFS
const mensajesGifs = [
    "Amor congelado 🎂",
    "Pequeño gran amor",
    "¡Eres única!",
    "Te abrazo fuerte",
    "Nuestro momento favorito",
    "Recuerdos de ¡Eres mi vida!",
    "Te amo <3",
    "¡Eres mi todo!",
    "Rosas para mi amor",
    "Mi corazón es tuyo",
    "Beso eterno",
    "Todo mi amor",
    "Corazón latiendo",
    "Siempre juntos",
    "Amor infinito",
    "Para siempre ❤️"
];

// MENSAJES PARA LAS FOTOS
const mensajesFotos = [
    "Eres perfecta 🌟",
    "Nunca te dejare sola 💕",
    "Mi hermoso atardecer 😊",
    "Una vida sin ti ✨",
    "Llegaste a mi vida sin yo buscar 👫",
    "Te pienso todo el día 🥰",
    "Siempre en mis pensamientos 💭"
];

// ========== ELEMENTOS DOM ==========
const musica = document.getElementById('musica');
const btnSi = document.getElementById('btn-si');
const btnNo = document.getElementById('btn-no');
const bloquePregunta = document.getElementById('bloque-pregunta');
const contenedorTexto = document.getElementById('texto-escrito');
const pantallaInicio = document.getElementById('pantalla-inicio');
const pantallaFinal = document.getElementById('pantalla-final');
const pantallaRecuerdos = document.getElementById('pantalla-recuerdos');
const contenedorRecuerdos = document.getElementById('contenedor-recuerdos');
const btnSiguiente = document.getElementById('btn-siguiente-recuerdo');
const btnVolverInicio = document.getElementById('btn-volver-inicio');

let recuerdoActual = 0;

// ========== CORREGIR IMAGEN DEL CORAZÓN ==========
// Esta función asegura que la imagen del corazón se cargue
function corregirImagenCorazon() {
    const imgCorazon = document.getElementById('foto-especial');
    if (imgCorazon) {
        // Intentar cargar mividalinda.jpeg
        imgCorazon.src = 'mividalinda.jpeg';
        imgCorazon.onerror = function() {
            console.log("No se encontró mividalinda.jpeg, usando una foto de la carpeta recuerdos");
            // Si no encuentra mividalinda.jpeg, usar una foto de respaldo
            if (misFotos.length > 0) {
                this.src = CARPETA_RECURSOS + misFotos[0];
            }
        };
    }
}

// ========== MÚSICA ==========
document.addEventListener('DOMContentLoaded', () => {
    musica.volume = 0.4;
    musica.play().catch(() => {
        const btnMusica = document.createElement('button');
        btnMusica.textContent = '🎵 Activar Música';
        btnMusica.style.cssText = `
            position: fixed; bottom: 20px; right: 20px; 
            background: #ff4d6d; color: white; border: none; 
            padding: 12px 25px; border-radius: 50px; cursor: pointer; 
            z-index: 2000; box-shadow: 0 0 20px #ff4d6d;
            font-size: 1rem;
        `;
        btnMusica.onclick = () => { musica.play(); btnMusica.remove(); };
        document.body.appendChild(btnMusica);
    });
    
    // Corregir imagen del corazón
    corregirImagenCorazon();
});

// ========== ESCRITURA PROGRESIVA ==========
let lineaActual = 0;

function escribirEfecto() {
    if (lineaActual < textoParaEscribir.length) {
        let p = document.createElement('p');
        p.className = 'linea-animada';
        p.innerText = textoParaEscribir[lineaActual];
        contenedorTexto.appendChild(p);
        lineaActual++;
        setTimeout(escribirEfecto, 2800);
    } else {
        setTimeout(() => bloquePregunta.classList.remove('oculto'), 1000);
    }
}

window.onload = escribirEfecto;

// ========== FLORES ==========
function crearFlor(x, y, contenedor, delay, clase = '') {
    setTimeout(() => {
        const flor = document.createElement('div');
        flor.className = `flor ${clase}`;
        flor.style.left = x + "px";
        flor.style.top = y + "px";
        
        for (let i = 0; i < 5; i++) {
            const petalo = document.createElement('div');
            petalo.className = 'petalo';
            petalo.style.transform = `rotate(${i * 72}deg)`;
            flor.appendChild(petalo);
        }
        contenedor.appendChild(flor);
    }, delay);
}

// ========== EVENTO SÍ ==========
btnSi.addEventListener('click', () => {
    musica.play();
    pantallaInicio.classList.add('oculto');
    pantallaFinal.classList.remove('oculto');
    
    let delay = 0;

    // Marco de flores
    const marco = document.getElementById('marco-flores-corazon');
    for (let t = 0; t <= Math.PI * 2; t += 0.2) {
        const r = 215;
        const x = 225 + r * Math.pow(Math.sin(t), 3);
        const y = 200 - r * (0.85 * Math.cos(t) - 0.35 * Math.cos(2*t));
        crearFlor(x, y, marco, delay, 'flor-corazon');
        delay += 60;
    }

    // Camino de flores
    const camino = document.getElementById('camino-flores');
    const screenHeight = window.innerHeight;
    for (let i = 0; i < 15; i++) {
        const yPos = screenHeight * 0.85 - (i * 45);
        crearFlor(window.innerWidth/2 - 80, yPos, camino, delay, 'flor-camino-izquierda');
        crearFlor(window.innerWidth/2 + 80, yPos, camino, delay + 100, 'flor-camino-derecha');
        delay += 150;
    }

    // Cargar laterales
    setTimeout(() => {
        const izq = document.getElementById('muro-izquierdo');
        const der = document.getElementById('muro-derecho');
        izq.innerHTML = '';
        der.innerHTML = '';

        // Crear lista combinada
        const todosLosRecursos = [];
        
        // Agregar GIFs
        misGifs.forEach((gif, index) => {
            todosLosRecursos.push({
                tipo: 'gif',
                archivo: gif,
                mensaje: mensajesGifs[index % mensajesGifs.length]
            });
        });
        
        // Agregar FOTOS
        misFotos.forEach((foto, index) => {
            todosLosRecursos.push({
                tipo: 'foto',
                archivo: foto,
                mensaje: mensajesFotos[index % mensajesFotos.length]
            });
        });

        // Mezclar y dividir
        const recursosMezclados = todosLosRecursos.sort(() => Math.random() - 0.5);
        const mitad = Math.ceil(recursosMezclados.length / 2);

        // Lado izquierdo
        recursosMezclados.slice(0, mitad).forEach((recurso, index) => {
            setTimeout(() => {
                const item = document.createElement('div');
                item.className = 'elemento-lateral';
                
                const img = document.createElement('img');
                img.src = CARPETA_RECURSOS + recurso.archivo;
                img.alt = recurso.mensaje;
                
                if (recurso.tipo === 'gif') {
                    img.style.objectFit = 'contain';
                    img.style.background = 'rgba(0,0,0,0.2)';
                } else {
                    img.style.objectFit = 'cover';
                }
                
                img.onerror = function() {
                    console.log("Error con:", recurso.archivo);
                    this.outerHTML = `<div style="font-size:3rem;">${recurso.tipo === 'gif' ? '🎬' : '📸'}</div>`;
                };
                
                const p = document.createElement('p');
                p.textContent = recurso.mensaje;
                
                item.appendChild(img);
                item.appendChild(p);
                izq.appendChild(item);
            }, index * 150);
        });

        // Lado derecho
        recursosMezclados.slice(mitad).forEach((recurso, index) => {
            setTimeout(() => {
                const item = document.createElement('div');
                item.className = 'elemento-lateral';
                
                const img = document.createElement('img');
                img.src = CARPETA_RECURSOS + recurso.archivo;
                img.alt = recurso.mensaje;
                
                if (recurso.tipo === 'gif') {
                    img.style.objectFit = 'contain';
                    img.style.background = 'rgba(0,0,0,0.2)';
                } else {
                    img.style.objectFit = 'cover';
                }
                
                img.onerror = function() {
                    console.log("Error con:", recurso.archivo);
                    this.outerHTML = `<div style="font-size:3rem;">${recurso.tipo === 'gif' ? '🎬' : '📸'}</div>`;
                };
                
                const p = document.createElement('p');
                p.textContent = recurso.mensaje;
                
                item.appendChild(img);
                item.appendChild(p);
                der.appendChild(item);
            }, index * 150);
        });
    }, 2000);
});

// ========== EVENTO NO ==========
btnNo.addEventListener('click', () => {
    musica.play();
    pantallaInicio.classList.add('oculto');
    pantallaRecuerdos.classList.remove('oculto');
    
    // Crear lista combinada
    const todosLosRecursos = [];
    
    misGifs.forEach((gif, index) => {
        todosLosRecursos.push({
            tipo: 'gif',
            archivo: gif,
            mensaje: mensajesGifs[index % mensajesGifs.length]
        });
    });
    
    misFotos.forEach((foto, index) => {
        todosLosRecursos.push({
            tipo: 'foto',
            archivo: foto,
            mensaje: mensajesFotos[index % mensajesFotos.length]
        });
    });
    
    window.recuerdosMezclados = todosLosRecursos.sort(() => Math.random() - 0.5);
    recuerdoActual = 0;
    mostrarRecuerdo(0);
    btnSiguiente.classList.remove('oculto');
});

function mostrarRecuerdo(index) {
    if (index < window.recuerdosMezclados.length) {
        const recuerdo = window.recuerdosMezclados[index];
        const estilo = recuerdo.tipo === 'gif' ? 'contain' : 'cover';
        
        contenedorRecuerdos.innerHTML = `
            <div class="recuerdo-activo">
                <img src="${CARPETA_RECURSOS}${recuerdo.archivo}" 
                     alt="${recuerdo.mensaje}"
                     style="object-fit: ${estilo}; width:100%; height:300px; border-radius:20px; border:3px solid #ff8da1;"
                     onerror="this.outerHTML='<div style=\'font-size:5rem; margin:20px;\'>${recuerdo.tipo === 'gif' ? '🎬' : '📸'}</div>'">
                <p>${recuerdo.mensaje}</p>
                <div class="progreso-recuerdos">Recuerdo ${index + 1} de ${window.recuerdosMezclados.length}</div>
            </div>
        `;
        recuerdoActual = index;
    } else {
        btnSiguiente.classList.add('oculto');
        contenedorRecuerdos.innerHTML = `
            <div class="recuerdo-activo">
                <h2 style="color:#ffb7c5; font-size:2.5rem;">❤️</h2>
                <p style="font-size:2rem;">¡Todos los recuerdos vistos!</p>
            </div>
        `;
    }
}

btnSiguiente.addEventListener('click', () => {
    mostrarRecuerdo(recuerdoActual + 1);
});

btnVolverInicio.addEventListener('click', () => {
    pantallaRecuerdos.classList.add('oculto');
    pantallaInicio.classList.remove('oculto');
    contenedorRecuerdos.innerHTML = '';
    recuerdoActual = 0;
});