let numerosCompletados = [];

// AUDIO FINAL
const audioLogro = new Audio("audio/logro.mp3");

function seleccionarNumero(elemento, numero){

    document.querySelectorAll(".numero")
    .forEach(n => n.classList.remove("seleccionado"));

    elemento.classList.add("seleccionado");

    let voz = new SpeechSynthesisUtterance(numero);

    voz.lang = "es-ES";

    speechSynthesis.cancel();
    speechSynthesis.speak(voz);

    mostrarPinguinos(numero);

    // GUARDAR NÚMEROS PRESIONADOS
    if(!numerosCompletados.includes(numero)){

        numerosCompletados.push(numero);
    }

    // SI YA COMPLETÓ LOS 10
    if(numerosCompletados.length === 10){

        mostrarMensajeFinal();

        lanzarConfeti();

        audioLogro.play();
    }
}

function mostrarPinguinos(cantidad){

    let contenedor = document.querySelector(".pinguinos");

    contenedor.innerHTML = "";

    for(let i = 0; i < cantidad; i++){

        let img = document.createElement("img");

        img.src = "img/pinguino.png";

        img.classList.add("pinguino");

        img.onclick = function(){

            let voz = new SpeechSynthesisUtterance(cantidad);

            voz.lang = "es-ES";

            speechSynthesis.cancel();
            speechSynthesis.speak(voz);
        };

        contenedor.appendChild(img);
    }
}


function mostrarMensajeFinal(){

    let mensaje = document.getElementById("mensaje-final");

    document.getElementById("overlay").style.display = "block";

    mensaje.innerHTML = `
        <div class="contenido-final">

            <h2>🎉 ¡FELICIDADES! 🎉</h2>

            <p>Completaste la actividad correctamente.</p>

            <p>⭐ Ya puedes optar al juego ⭐</p>

            <button class="btn-juego" onclick="irAJuego()">
                IR AL JUEGO
            </button>

        </div>
    `;

    mensaje.style.display = "block";
}

function irAJuego(){

    window.location.href = "juego.html";
}


function lanzarConfeti(){

    const canvas = document.getElementById("confetti");

    const ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth;

    canvas.height = window.innerHeight;

    let confetis = [];

    for(let i = 0; i < 150; i++){

        confetis.push({

            x: Math.random() * canvas.width,

            y: Math.random() * canvas.height - canvas.height,

            size: Math.random() * 8 + 4,

            speed: Math.random() * 3 + 2,

            color: `hsl(${Math.random() * 360},100%,50%)`
        });
    }

    function animar(){

        ctx.clearRect(0,0,canvas.width,canvas.height);

        confetis.forEach(c => {

            ctx.fillStyle = c.color;

            ctx.fillRect(c.x, c.y, c.size, c.size);

            c.y += c.speed;

            if(c.y > canvas.height){

                c.y = -10;
            }
        });

        requestAnimationFrame(animar);
    }

    animar();
}

    let nombre = localStorage.getItem("nombre");
    let avatar = localStorage.getItem("avatar");

    document.getElementById("mensaje").innerText =
        "Bienvenido " + nombre + ", ¿estás listo para aprender?";
    document.getElementById("avatar").src = avatar;