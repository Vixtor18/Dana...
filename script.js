function mostrarCarta() {
    const carta = document.getElementById("carta");

    if (carta.style.display === "none") {
        carta.style.display = "block";
    } else {
        carta.style.display = "none";
    }
}
function entrar() {
    document.getElementById("bienvenida").style.display = "none";
    document.getElementById("contenido").style.display = "block";
}
// Fecha en la que comenzaron a ser novios
const fechaInicio = new Date("2026-01-20T00:00:00");

function actualizarContador() {
    const ahora = new Date();
    const diferencia = ahora - fechaInicio;

    const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
    const horas = Math.floor((diferencia / (1000 * 60 * 60)) % 24);
    const minutos = Math.floor((diferencia / (1000 * 60)) % 60);
    const segundos = Math.floor((diferencia / 1000) % 60);

    document.getElementById("contador").innerHTML =
        `${dias} días, ${horas} horas, ${minutos} minutos y ${segundos} segundos ❤️`;
}

actualizarContador();
setInterval(actualizarContador, 1000);
function verVideo() {
    document.getElementById("videoContainer").style.display = "block";

    const video = document.getElementById("video");

    video.currentTime = 0;
    video.play();
}