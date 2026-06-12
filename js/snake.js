const tablero =
document.getElementById("tablero");

const objetivoTexto =
document.getElementById("objetivo");

const vidasTexto =
document.getElementById("vidas");

const puntosTexto =
document.getElementById("puntos");

const mensaje =
document.getElementById("mensaje");

let vidas = 3;
let puntos = 0;
let juego = null;

let iniciado = false;
let velocidad = 180;

let direccion = "right";

let serpiente = {
    x: 6,
    y: 6
};

let numeros = [];

const objetivo =
Math.random() < 0.5
? "PAR"
: "IMPAR";

objetivoTexto.innerHTML =
`Encuentra números ${objetivo}ES`;

document
.getElementById("btnVoz")
.onclick = () => {

    speechSynthesis.speak(
        new SpeechSynthesisUtterance(
            `Encuentra números ${objetivo}es`
        )
    );
};

function generarNumero(){

    let x;
    let y;

    do{

        x =
        Math.floor(Math.random()*12);

        y =
        Math.floor(Math.random()*12);

    }while(
        (x === serpiente.x &&
        y === serpiente.y)
    );

    numeros.push({

        x,
        y,

        valor:
        Math.floor(
            Math.random()*28
        ) + 1
    });
}

for(let i=0;i<8;i++){
    generarNumero();
}

function dibujar(){

    tablero.innerHTML = "";

    for(let y=0;y<12;y++){

        for(let x=0;x<12;x++){

            const celda =
            document.createElement("div");

            celda.className =
            "celda";

            const numero =
            numeros.find(n =>
                n.x === x &&
                n.y === y
            );

            if(numero){

                celda.classList
                .add("numero");

                celda.textContent =
                numero.valor;
            }

            if(
                serpiente.x === x &&
                serpiente.y === y
            ){

                celda.classList
                .add("serpiente");

                celda.textContent =
                "";
            }

            tablero.appendChild(celda);
        }
    }
}

function mover(){

    switch(direccion){

        case "up":
            serpiente.y--;
            break;

        case "down":
            serpiente.y++;
            break;

        case "left":
            serpiente.x--;
            break;

        case "right":
            serpiente.x++;
            break;
    }

    if(serpiente.x < 0)
    serpiente.x = 11;

    if(serpiente.x > 11)
    serpiente.x = 0;

    if(serpiente.y < 0)
    serpiente.y = 11;

    if(serpiente.y > 11)
    serpiente.y = 0;

    verificarNumero();

    dibujar();
}

function verificarNumero(){

    const indice =
    numeros.findIndex(n =>

        n.x === serpiente.x &&
        n.y === serpiente.y
    );

    if(indice === -1)
    return;

    const valor =
    numeros[indice].valor;

    const correcto =

    objetivo === "PAR"
    ? valor % 2 === 0
    : valor % 2 !== 0;

    if(correcto){

        puntos++;

        puntosTexto.textContent =
        puntos;

    }else{

        vidas--;

        vidasTexto.innerHTML =
        "❤️".repeat(vidas);
    }

    numeros.splice(indice,1);

    generarNumero();

    if(vidas <= 0){

        clearInterval(juego);

        mensaje.innerHTML =
        "😢 Perdiste";

        document
        .getElementById(
        "btnReiniciar"
        )
        .style.display =
        "inline-block";
    }

    if(puntos >= 5){

        clearInterval(juego);

        localStorage.setItem(
            "juego2Completado",
            "true"
        );

        document
        .getElementById("overlay")
        .style.display =
        "block";

        document
        .getElementById("modalFinal")
        .style.display =
        "block";
    }
}

document
.addEventListener(
"keydown",
e => {

    if(!iniciado)
    return;

    if(e.key === "ArrowUp")
    direccion = "up";

    if(e.key === "ArrowDown")
    direccion = "down";

    if(e.key === "ArrowLeft")
    direccion = "left";

    if(e.key === "ArrowRight")
    direccion = "right";
});

function cambiarVelocidad(v){

    velocidad = v;

    clearInterval(juego);

    juego =
    setInterval(
        mover,
        velocidad
    );
}

function iniciarJuego(){

    if(iniciado)
    return;

    iniciado = true;

    document
    .getElementById("btnComenzar")
    .style.display =
    "none";

    juego =
    setInterval(
        mover,
        velocidad
    );
}

dibujar();

