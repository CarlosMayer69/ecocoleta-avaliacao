let notaAtual = 0;

let totalAvaliacoes = 0;
let somaEstrelas = 0;
let somaNps = 0;

function avaliar(nota){

    notaAtual = nota;

    document.getElementById("nota").innerText =
    "Nota: " + notaAtual;
}

function enviar(){

    let nps =
    Number(document.getElementById("nps").value);

    let comentario =
    document.getElementById("comentario").value;

    if(notaAtual === 0){

        alert("Escolha uma nota em estrelas!");

        return;
    }

    totalAvaliacoes++;

    somaEstrelas += notaAtual;

    somaNps += nps;

    let mediaEstrelas =
    (somaEstrelas / totalAvaliacoes).toFixed(1);

    let mediaNps =
    (somaNps / totalAvaliacoes).toFixed(1);

    document.getElementById("media").innerText =
    "Média das estrelas: " + mediaEstrelas;

    document.getElementById("total").innerText =
    "Total de avaliações: " + totalAvaliacoes;

    document.getElementById("mediaNps").innerText =
    "Média NPS: " + mediaNps;

    console.log("Comentário:", comentario);

    alert("Avaliação enviada com sucesso!");

    document.getElementById("comentario").value = "";

    document.getElementById("nps").value = "";

    notaAtual = 0;

    document.getElementById("nota").innerText =
    "Nota: 0";
}