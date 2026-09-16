const ruleta = document.getElementById("ruleta");
const resultado = document.getElementById("resultado");

const modal = document.getElementById("modal");
const ganadorTexto = document.getElementById("ganadorTexto");

let opciones = [];
let grados = 0;

const colores = [
    "#ff4d4d",
    "#4da6ff",
    "#66ff66",
    "#ffd24d",
    "#bf80ff",
    "#ff944d",
    "#00cccc",
    "#ff66b3",
    "#00b894",
    "#e17055"
];

function crearRuleta() {

    // Limpiar la ruleta
    ruleta.innerHTML = `<div class="centro"></div>`;

    const texto = document.getElementById("opciones").value;

    opciones = texto
        .split("\n")
        .map(op => op.trim())
        .filter(op => op !== "");

    if (opciones.length < 2) {
        alert("Debes ingresar mínimo 2 opciones");
        return;
    }

    const angulo = 360 / opciones.length;

    // Crear los colores de la ruleta
    let gradiente = "conic-gradient(";

    opciones.forEach((opcion, index) => {

        const inicio = angulo * index;
        const fin = inicio + angulo;

        gradiente += `
            ${colores[index % colores.length]}
            ${inicio}deg ${fin}deg
        `;

        if (index < opciones.length - 1) {
            gradiente += ",";
        }

    });

    gradiente += ")";

    ruleta.style.background = gradiente;

    // Crear los nombres
    opciones.forEach((opcion, index) => {

        const textoElemento = document.createElement("div");

        textoElemento.classList.add("segmento-texto");

        const rotacion = (angulo * index) + (angulo / 2);

        textoElemento.style.setProperty(
            "--rotacion",
            `${rotacion}deg`
        );

        textoElemento.innerHTML = opcion;

        ruleta.appendChild(textoElemento);

    });

}


function girarRuleta() {

    if (opciones.length === 0) {
        alert("Primero crea la ruleta");
        return;
    }

    const extra = Math.floor(Math.random() * 360);

    grados += 3600 + extra;

    ruleta.style.transform = `rotate(${grados}deg)`;

    setTimeout(() => {

        const angulo = 360 / opciones.length;

        /*
         * La flecha está arriba.
         * En CSS, 0 grados corresponde a la parte superior.
         *
         * Calculamos qué posición original de la ruleta
         * quedó debajo de la flecha.
         */
        const posicionFinal =
            (360 - (grados % 360)) % 360;

        const index =
            Math.floor(posicionFinal / angulo) %
            opciones.length;

        resultado.innerHTML =
            `🎉 ${opciones[index]}`;

        ganadorTexto.innerHTML =
            opciones[index];

        modal.style.display = "flex";

    }, 5000);

}


function cerrarModal() {

    modal.style.display = "none";

}


function eliminarGanador() {

    const ganador = ganadorTexto.innerHTML;

    opciones = opciones.filter(
        op => op !== ganador
    );

    document.getElementById("opciones").value =
        opciones.join("\n");

    crearRuleta();

    cerrarModal();

}
