
    let nombre = localStorage.getItem("nombre");
    let avatar = localStorage.getItem("avatar");

    document.getElementById("mensaje").innerText =
        "Bienvenido " + nombre + ", ¿estás listo para aprender?";
    document.getElementById("avatar").src = avatar;


    function irActividad1(){
        window.location.href = "actividad1.html";
    }



