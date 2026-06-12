const btnComenzar =
document.getElementById("btnComenzar");

const pantallaInicio =
document.getElementById("pantallaInicio");

const operacionTexto =
document.getElementById("operacion");

const vidasTexto =
document.getElementById("vidas");

const puntosTexto =
document.getElementById("puntos");

const auto =
document.getElementById("auto");

const respuestaIzquierda =
document.getElementById("respuestaIzquierda");

const respuestaDerecha =
document.getElementById("respuestaDerecha");

let vidas = 3;
let puntos = 0;

let velocidadJuego = 4;

let juegoActivo = false;

let posicionAuto = 0;

/*
0 = izquierda
1 = derecha
*/

let respuestaCorrecta = 0;

let intervaloJuego;

/* POSICIÓN INICIAL */

auto.style.left = "25%";

/* COMENZAR */

btnComenzar.addEventListener("click",()=>{

    pantallaInicio.style.display =
    "none";

    juegoActivo = true;

    generarOperacion();

    intervaloJuego =
    setInterval(
        moverRespuestas,
        20
    );
});

/* OPERACIONES */

function generarOperacion(){

    let tipo =
    Math.floor(Math.random()*4);

    let a,b,texto;

    if(tipo===0){

        a =
        Math.floor(Math.random()*10)+1;

        b =
        Math.floor(Math.random()*10)+1;

        respuestaCorrecta =
        a+b;

        texto =
        `${a} + ${b}`;
    }

    else if(tipo===1){

        a =
        Math.floor(Math.random()*20)+10;

        b =
        Math.floor(Math.random()*10)+1;

        respuestaCorrecta =
        a-b;

        texto =
        `${a} - ${b}`;
    }

    else if(tipo===2){

        a =
        Math.floor(Math.random()*10)+1;

        b =
        Math.floor(Math.random()*10)+1;

        respuestaCorrecta =
        a*b;

        texto =
        `${a} × ${b}`;
    }

    else{

        b =
        Math.floor(Math.random()*9)+1;

        respuestaCorrecta =
        Math.floor(Math.random()*9)+1;

        a =
        b*respuestaCorrecta;

        texto =
        `${a} ÷ ${b}`;
    }

    operacionTexto.innerHTML =
    texto + " = ?";

    let incorrecta =
    respuestaCorrecta +
    (
        Math.floor(Math.random()*8)+1
    );

    if(Math.random()<0.5){

        respuestaIzquierda.innerHTML =
        respuestaCorrecta;

        respuestaDerecha.innerHTML =
        incorrecta;

        respuestaIzquierda.dataset.correcta =
        "true";

        respuestaDerecha.dataset.correcta =
        "false";
    }

    else{

        respuestaDerecha.innerHTML =
        respuestaCorrecta;

        respuestaIzquierda.innerHTML =
        incorrecta;

        respuestaDerecha.dataset.correcta =
        "true";

        respuestaIzquierda.dataset.correcta =
        "false";
    }

    respuestaIzquierda.style.top =
    "-120px";

    respuestaDerecha.style.top =
    "-120px";
}

/* MOVIMIENTO */

function moverRespuestas(){

    if(!juegoActivo)
    return;

    let topActual =
    parseInt(
        respuestaIzquierda.style.top
    );

    topActual += velocidadJuego;

    respuestaIzquierda.style.top =
    topActual + "px";

    respuestaDerecha.style.top =
    topActual + "px";

    if(topActual > 500){

        verificarRespuesta();

        generarOperacion();
    }
}

/* VERIFICAR */

function verificarRespuesta(){

    let correcta;

    if(posicionAuto===0){

        correcta =
        respuestaIzquierda
        .dataset.correcta === "true";
    }

    else{

        correcta =
        respuestaDerecha
        .dataset.correcta === "true";
    }

    if(correcta){

        puntos++;

        puntosTexto.innerHTML =
        puntos + " / 15";
    }

    else{

        vidas--;

        vidasTexto.innerHTML =
        "❤️".repeat(vidas);
    }

    if(vidas<=0){

        perderJuego();
    }

    if(puntos>=15){

        ganarJuego();
    }
}

/* GANAR */

function ganarJuego(){

    juegoActivo = false;

    clearInterval(intervaloJuego);

    localStorage.setItem(
        "juego3Completado",
        "true"
    );

    document
    .getElementById("overlay")
    .style.display =
    "block";

    document
    .getElementById("modalVictoria")
    .style.display =
    "block";
}

/* PERDER */

function perderJuego(){

    juegoActivo = false;

    clearInterval(intervaloJuego);

    document
    .getElementById("overlay")
    .style.display =
    "block";

    document
    .getElementById("modalDerrota")
    .style.display =
    "block";
}

/* TECLAS */

document
.addEventListener(
"keydown",
e=>{

    if(!juegoActivo)
    return;

    if(e.key==="ArrowLeft"){

        posicionAuto = 0;

        auto.style.left =
        "25%";
    }

    if(e.key==="ArrowRight"){

        posicionAuto = 1;

        auto.style.left =
        "65%";
    }

    if(e.key==="ArrowUp"){

        velocidadJuego += 1;

        if(
            velocidadJuego > 10
        ){

            velocidadJuego = 10;
        }
    }

    if(e.key==="ArrowDown"){

        velocidadJuego -= 1;

        if(
            velocidadJuego < 2
        ){

            velocidadJuego = 2;
        }
    }
});