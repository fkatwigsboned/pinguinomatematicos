let avatarSeleccionado = null;

                function hablar(texto) {
                    let mensaje = new SpeechSynthesisUtterance(texto);
                    mensaje.lang = "es-ES";
                    speechSynthesis.speak(mensaje);
                }

                function seleccionarAvatar(img) {
                    let avatares = document.querySelectorAll(".avatars img");
                    avatares.forEach(a => a.classList.remove("seleccionado"));

                    img.classList.add("seleccionado");
                    avatarSeleccionado = img;

                    hablar("Avatar seleccionado");
                }

            function validar() {
                        let nombre = document.getElementById("nombre").value.trim();

                        if (nombre === "" && avatarSeleccionado === null) {
                            hablar("Debes escribir tu nombre y seleccionar un avatar");
                        } 
                        else if (nombre === "") {
                            hablar("Debes escribir tu nombre");
                        }
                        else if (avatarSeleccionado === null) {
                            hablar("Debes seleccionar un avatar");
                        }
                        else {
                            hablar("Bien hecho, " + nombre);
                            lanzarConfeti();

                            localStorage.setItem("nombre", nombre);
                            localStorage.setItem("avatar", avatarSeleccionado.src);

                            setTimeout(() => {
                                window.location.href = "bienvenida.html";
                            }, 2000);
                        }
                    }

            function lanzarConfeti() {
                for (let i = 0; i < 60; i++) {
                    let confeti = document.createElement("div");
                    confeti.classList.add("confeti");

                    confeti.style.left = Math.random() * 100 + "vw";
                    confeti.style.backgroundColor =
                        "hsl(" + Math.random() * 360 + ", 100%, 70%)";

                    document.body.appendChild(confeti);

                    setTimeout(() => confeti.remove(), 3000);
                }
            }