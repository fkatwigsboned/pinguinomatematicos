const niveles = [1,2,3,4,5,6,7,8,9,10];

// mezclar niveles aleatoriamente.
// Porque el orden es una ilusión frágil creada por docentes con Excel.
niveles.sort(() => Math.random() - 0.5);

let nivelActual = 0;
let cantidadPinguinos = 0;

let vidas = 3;

const numeroObjetivo = document.getElementById("numeroObjetivo");
const cajaPinguinos = document.getElementById("cajaPinguinos");
const mensaje = document.getElementById("mensaje");
const vidasTexto = document.getElementById("vidas");
const btnReiniciar = document.getElementById("btnReiniciar");

function actualizarVidas(){

    let corazones = "";

    for(let i = 0; i < vidas; i++){
        corazones += "❤️ ";
    }

    vidasTexto.innerHTML = corazones;

    if(vidas === 1){
        vidasTexto.classList.add("perder");
    }
}

function cargarNivel(){

    if(nivelActual >= niveles.length){

        numeroObjetivo.innerHTML = "🏆";

        mensaje.innerHTML =
        "¡Completaste el juego correctamente! 🎉";

        mensaje.className = "mensaje correcto";

        document.querySelector(".botones").style.display = "none";

        // mostrar botón siguiente
        document.getElementById("btnSiguiente")
        .style.display = "inline-block";

        // reproducir audio
        document.getElementById("audioVictoria")
        .play();

        // lanzar confetti
        lanzarConfetti();

        return;
    }

    reiniciarCaja();

    numeroObjetivo.textContent = niveles[nivelActual];

    mensaje.innerHTML = "";
}

function agregarPinguino(){

    const img = document.createElement("img");

    img.src = "img/pinguino.png";

    img.classList.add("pinguino");

    cajaPinguinos.appendChild(img);

    cantidadPinguinos++;
}

function reiniciarCaja(){

    cajaPinguinos.innerHTML = "";

    cantidadPinguinos = 0;
}

function perderJuego(){

    mensaje.innerHTML =
    "Perdiste tus 3 vidas 😢";

    mensaje.className = "mensaje incorrecto";

    document.querySelector(".botones").style.display = "none";

    btnReiniciar.style.display = "inline-block";
}

function comprobarCantidad(){

    const numeroCorrecto = niveles[nivelActual];

    if(cantidadPinguinos === numeroCorrecto){

        mensaje.innerHTML = "¡Correcto! 🎉";

        mensaje.className = "mensaje correcto";

        nivelActual++;

        setTimeout(() => {
            cargarNivel();
        }, 1200);

    }else{

        vidas--;

        actualizarVidas();

        if(vidas <= 0){

            perderJuego();

            return;
        }

        mensaje.innerHTML =
        "Incorrecto, vuelve a intentarlo";

        mensaje.className = "mensaje incorrecto";
    }
}

actualizarVidas();

cargarNivel();

function lanzarConfetti(){

    const duration = 5000;

    const end = Date.now() + duration;

    (function frame(){

        confetti({
            particleCount:5,
            angle:60,
            spread:55,
            origin:{ x:0 }
        });

        confetti({
            particleCount:5,
            angle:120,
            spread:55,
            origin:{ x:1 }
        });

        if(Date.now() < end){
            requestAnimationFrame(frame);
        }

    })();
}