let painel     = []; // lista dos botões 
let sequencia  = [];
let rodada          = 0;
const tempoPasso    = 600;
let passoJogador    = 0;
let bloqueado       = true;
let partida_on      = false;
let timerLimite     = null;


function iniciarTimerRodada() {
    clearTimeout(timerLimite);
    const limiteMs = rodada * 2500;

    timerLimite = setTimeout(() => {
        if (!partida_on) return;
        console.log("Tempo esgotado na rodada:", rodada);
        encerrarPartida();
    }, limiteMs);
}

function encerrarPartida(){

    passoJogador    = 0;
    rodada          = 0;
    clearTimeout (timerLimite);
    timerLimite     = null;
    partida_on      = false;
    bloqueado       = true;
    GerarPlay();

}

for (let i = 0; i < 9; i++) {  // Carrega os botões
    painel.push(document.getElementById("bt" + (i + 1)));
  
}

const play_score = document.getElementById("play-set")
// captura o espaço para o botão de play


function GerarPlay (){// gera botão de play
    if(!play_score || partida_on ) return;
    
        const btn_st = document.createElement('button');
        btn_st.classList.add("st-play");
        btn_st.textContent = " PLAY " ;
        play_score.appendChild(btn_st);


        btn_st.onclick = function() {
            this.classList.add("st-play-ativo");
            partida_on = true;
            sequencia.length = 0;
            setTimeout(()=>{
                btn_st.remove();
                ProximaRodada();
            },200); 
        
    
}
}
GerarPlay();

function ProximaRodada() {
    clearTimeout(timerLimite);
    bloqueado = false;
    passoJogador = 0;
    rodada++;
    sortearNumero();
    if (!bloqueado)  MostrarSequencia();
}

function sortearNumero() { // sorteia um índice para o vetor de painel e salva no vetor de sequencia.
    const max = painel.length -1; 
    const min = 0; 
    let indiceSorteado = Math.floor(Math.random() * (max - min + 1)) + min;
    sequencia.push(indiceSorteado);
    console.log("Sorteio dos índices: ",sequencia);
}

function MostrarSequencia() {
    sequencia.forEach((indiceBotao, idx) => {
        const clickBt = painel[indiceBotao];

        if (!clickBt) {
            console.log("Falha em importar o botão a sequência!");
            return;
        }

        const TempoLuz = idx * tempoPasso;
        const TempoLuzFim = TempoLuz + tempoPasso * 0.6;

        console.log("brilho", idx, "---", indiceBotao);

        setTimeout(function () {
            clickBt.classList.add("ativo");
        }, TempoLuz);

        setTimeout(function () {
            clickBt.classList.remove("ativo");
        }, TempoLuzFim);
    });

    const fimAnimacao = sequencia.length * tempoPasso;

    setTimeout(function () {
        if (!partida_on) return;
        bloqueado = false;
        iniciarTimerRodada();
    }, fimAnimacao);
}

for (let i = 0; i < 9; i++) {
    const botao = painel[i];
    if (!botao) continue;

    botao.onclick = function () {
        if (!partida_on || bloqueado) return;

        this.classList.add("ativo");
        setTimeout(() => {
            this.classList.remove("ativo");
        }, tempoPasso * 0.5);

        VerificaJogada(i);
    };
}

function VerificaJogada(indiceAtual){

    
    if (indiceAtual !== sequencia[passoJogador]){
        encerrarPartida ();
        console.log("Verifiacçaõ de jogada: INVALIDO", ":::: passoJogador = ", passoJogador);
        return;
    }
    passoJogador++;
    console.log("Verifiacçaõ de jogada: VÁLIDO", ":::: passoJogador = ", passoJogador);
    
    if(passoJogador === sequencia.length){
        
        clearTimeout(timerLimite);
       setTimeout(() => {
            if (partida_on) ProximaRodada();
        }, 700);
    }
   
    
}



