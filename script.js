const celdas = document.querySelectorAll(".celda");
const estadoTexto = document.getElementById("estado");
const botonReiniciar = document.getElementById("reiniciar");

let turno = "X";
let tablero = ["","","","","","","","",""];
let juegoActivo = true;

const ganar = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

celdas.forEach(celda=>{
    celda.addEventListener("click", clickCelda);
});

function clickCelda(){
    const index = this.dataset.index;

    if(tablero[index]!=="" || !juegoActivo) return;

    tablero[index]=turno;
    this.textContent=turno;

    verificarGanador();

    turno = turno==="X" ? "O":"X";
    estadoTexto.textContent="Turno: "+turno;
}

function verificarGanador(){
    for(let combo of ganar){
        const [a,b,c]=combo;

        if(tablero[a] && tablero[a]===tablero[b] && tablero[a]===tablero[c]){
            estadoTexto.textContent="Ganó "+tablero[a];
            juegoActivo=false;
            return;
        }
    }

    if(!tablero.includes("")){
        estadoTexto.textContent="Empate";
        juegoActivo=false;
    }
}

botonReiniciar.addEventListener("click",()=>{
    tablero=["","","","","","","","",""];
    juegoActivo=true;
    turno="X";
    estadoTexto.textContent="Turno: X";
    celdas.forEach(c=>c.textContent="");
});
