const celulas = document.querySelectorAll(".cell");
let verificarTurno = true;

const jogador_X = 'X';
const jogador_O = 'O';
let vitorias_X = 0;
let vitorias_O = 0;

const combinacoes = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

document.addEventListener('click', (evento) => {
    if(evento.target.matches('.cell') && evento.target.textContent === '') {
        jogar(evento.target.id);
    }
});

function jogar(id) {
    const celula = document.getElementById(id);
    const turno = verificarTurno ? jogador_X : jogador_O;
    
    celula.textContent = turno;
    celula.classList.add(turno);
    verificarVencedor(turno);
}

function verificarVencedor(turno) {
    const vencedor = combinacoes.some((combinacao) => {
        return combinacao.every((indice) => {
            return celulas[indice].classList.contains(turno); 
        });
    });

    if (vencedor){
        finalizarJogo(turno);
    } else if (verificarEmpate()) {
        finalizarJogo();
    } else {
        verificarTurno = !verificarTurno;
    }
}

function verificarEmpate() {
    return [...celulas].every((celula) => {
        return celula.classList.contains(jogador_X) || celula.classList.contains(jogador_O);
    });
}

function finalizarJogo(vencedor = null) {
    if (vencedor) {
        alert('Vencedor: ' + vencedor);
        vitorias_X += vencedor === jogador_X ? 1 : 0;
        vitorias_O += vencedor === jogador_O ? 1 : 0;
        document.getElementById("vitorias-X").textContent = vitorias_X;
        document.getElementById("vitorias-O").textContent = vitorias_O;
    } else {
        alert('Empate!');
    }

    reiniciarJogo();
}

function reiniciarJogo() {
    celulas.forEach((celula) => {
        celula.textContent = "";
        celula.classList.remove(jogador_X, jogador_O);
    });

    verificarTurno = true;
}