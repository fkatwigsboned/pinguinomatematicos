let vidas = 3;

let numerosGenerados = [];

let respuestaCorrecta = [];

let numeroSeleccionado = null;

const vidasTexto =
document.getElementById("vidas");

const zonaNumeros =
document.getElementById("numerosDesordenados");

const recta =
document.getElementById("recta");

const mensaje =
document.getElementById("mensaje");

actualizarVidas();

generarActividad();

/* VOZ */

document
.getElementById("btnVoz")
.addEventListener("click",()=>{

    const voz =
    new SpeechSynthesisUtterance(
    "Ordena los números en la recta numérica");

    voz.lang="es-ES";

    speechSynthesis.speak(voz);

});

/* GENERAR */

function generarActividad(){

    numerosGenerados=[];

    while(numerosGenerados.length<8){

        let numero =
        Math.floor(Math.random()*998)+2;

        if(!numerosGenerados.includes(numero)){

            numerosGenerados.push(numero);
        }
    }

    respuestaCorrecta =
    [1,...numerosGenerados.sort((a,b)=>a-b),1000];

    crearNumeros();

    crearRecta();
}

/* MOSTRAR NÚMEROS */

function crearNumeros(){

    zonaNumeros.innerHTML = "";

    let mezclados =
    [...numerosGenerados]
    .sort(() => Math.random() - 0.5);

    mezclados.forEach(numero => {

        const div =
        document.createElement("div");

        div.className = "numero";

        div.textContent = numero;

        div.draggable = true;

        div.addEventListener("dragstart", (e)=>{

            e.dataTransfer.setData(
                "text",
                numero
            );

            e.dataTransfer.setData(
                "id",
                numero
            );
        });

        zonaNumeros.appendChild(div);
    });
}
function crearRecta(){

    recta.innerHTML = "";

    for(let i=0; i<10; i++){

        const casilla =
        document.createElement("div");

        casilla.className = "casilla";

        if(i === 0){

            casilla.textContent = "1";

            casilla.classList.add("extremo");
        }

        else if(i === 9){

            casilla.textContent = "1000";

            casilla.classList.add("extremo");
        }

        else{

            casilla.addEventListener(
                "dragover",
                (e)=>{
                    e.preventDefault();
                }
            );

            casilla.addEventListener(
                "drop",
                (e)=>{

                    e.preventDefault();

                    if(casilla.textContent !== "")
                    return;

                    const numero =
                    e.dataTransfer.getData("text");

                    casilla.textContent =
                    numero;

                    document
                    .querySelectorAll(".numero")
                    .forEach(n=>{

                        if(
                            n.textContent === numero
                        ){
                            n.remove();
                        }
                    });
                }
            );
        }

        recta.appendChild(casilla);
    }
}

function comprobarRespuesta(){

    const casillas =
    document.querySelectorAll(".casilla");

    let respuestaUsuario=[];

    casillas.forEach(c=>{

        respuestaUsuario.push(
        Number(c.textContent));
    });

    let correcto=true;

    for(let i=0;i<10;i++){

        if(
        respuestaUsuario[i]
        !==
        respuestaCorrecta[i]
        ){

            correcto=false;
            break;
        }
    }

    if(correcto){

        mensaje.innerHTML =
        "🏆 ¡Felicitaciones! Has completado correctamente la recta numérica.";

        mensaje.className =
        "correcto";

        localStorage.setItem(
        "rectaCompletada",
        "true"
        );

        document
        .getElementById("zonaFinal")
        .style.display =
        "block";

        document
        .querySelector(".boton")
        .style.display =
        "none";

        return;
    }

    vidas--;

    actualizarVidas();

    mensaje.innerHTML =
    "❌ Incorrecto";

    mensaje.className =
    "incorrecto";

    if(vidas<=0){

        mensaje.innerHTML =
        "😢 Te quedaste sin vidas";

        document
        .getElementById("btnReiniciar")
        .style.display =
        "inline-block";
    }
}

/* VIDAS */

function actualizarVidas(){

    vidasTexto.innerHTML =
    "❤️".repeat(vidas);
}

/* REINICIAR */

function reiniciarJuego(){

    vidas=3;

    actualizarVidas();

    mensaje.innerHTML="";

    document
    .getElementById("btnReiniciar")
    .style.display="none";

    generarActividad();
}

localStorage.setItem(
    "rectaCompletada",
    "true"
);