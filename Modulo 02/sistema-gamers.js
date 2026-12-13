const prompt = require("prompt-sync")();

let time = [];
let continuar = true;

function mostrarMenu() {
  console.log("\n======================");
  console.log("------ SISTEMA DE GAMERS ------");
  console.log("1 - Cadastrar");
  console.log("2 - Deletar");
  console.log("3 - Mostrar equipe");
  console.log("4 - Cálculo da média da equipe");
  console.log("5 - Atualizar Pontuação");
  console.log("6 - Buscar jogador");
  console.log("7 - Sair");
}

function mostrarEquipe() {
  if (time.length === 0) {
    console.log("Nenhum jogador cadastrado.");
    return;
  }

  for (let i = 0; i < time.length; i++) {
    let jogador = time[i];

    console.log(
      i + 1 + ". " + jogador.nome +
      " | Função: " + jogador.funcao +
      " | Pontuação: " + jogador.pontuacao
    );
  }
}

function cadastrarJogador() {
  let nomeJogador = prompt("Digite o nome do Jogador: ");
  let funcaoJogador = prompt("Digite a função do time: ");
  let pontuacaoJogador = Number(prompt("Digite a pontuação: "));

  if (isNaN(pontuacaoJogador) || pontuacaoJogador < 0) {
    console.log("Pontuação inválida!");
    return;
  } else {
    let recruta = {
      nome: nomeJogador,
      funcao: funcaoJogador,
      pontuacao: pontuacaoJogador,
    };

    time.push(recruta);

    console.log("Jogador " + nomeJogador + " foi cadastrado com sucesso!");
  }
}

function deletarJogador() {
  if (time.length === 0) {
    console.log("Nenhum jogador cadastrado.");
    return;
  }

  let nomeDeletado = prompt("Digite um nome a ser deletado: ");
  let indexDeletado = -1;

  for (let i = 0; i < time.length; i++) {
    if (time[i].nome === nomeDeletado) {
      indexDeletado = i;
      break;
    }
  }

  if (indexDeletado === -1) {
    console.log("Jogador não encontrado.");
    return;
  }

  time.splice(indexDeletado, 1);

  console.log("Jogador deletado com sucesso!");
}

function calculoDaMedia() {
  if (time.length === 0) {
    console.log("Nenhum jogador cadastrado.");
    return;
  }

  let totalPontos = 0;

  for (let i = 0; i < time.length; i++) {
    totalPontos = totalPontos + time[i].pontuacao;
  }

  let mediaPontos = totalPontos / time.length;

  console.log("O time possui uma pontuação média de: " + mediaPontos);
}

function atualizarPontuacao() {
  console.log("\n--- ATUALIZAÇÃO DE RANKING ---");

  let nomeAtualizar = prompt(
    "Qual o nome do jogador que você quer atualizar? "
  );

  let jogadorEncontrado = false;

  for (let i = 0; i < time.length; i++) {
    let jogadorAtual = time[i];

    if (jogadorAtual.nome === nomeAtualizar) {
      let pontosNovos = Number(
        prompt("Quantos pontos ele ganhou hoje? ")
      );

      if (isNaN(pontosNovos) || pontosNovos < 0) {
        console.log("Pontuação inválida!");
        return;
      }

      jogadorAtual.pontuacao += pontosNovos;

      jogadorEncontrado = true;

      console.log(
        "SUCESSO! A pontuação de " +
        jogadorAtual.nome +
        " subiu para " +
        jogadorAtual.pontuacao +
        " pontos!"
      );

      break;
    }
  }

  if (jogadorEncontrado === false) {
    console.log("Jogador não encontrado.");
  }
}

function buscarJogador() {
  if (time.length === 0) {
    console.log("Nenhum jogador cadastrado.");
    return;
  }

  let nomeDesejado = prompt(
    "Digite o nome do jogador que deseja buscar: "
  );

  console.log("Buscando por: " + nomeDesejado + "...");

  let encontrou = false;

  for (let i = 0; i < time.length; i++) {
    let jogadorAtual = time[i];

    if (jogadorAtual.nome === nomeDesejado) {
      console.log("\n--- JOGADOR ENCONTRADO! ---");
      console.log("Nome: " + jogadorAtual.nome);
      console.log("Função: " + jogadorAtual.funcao);
      console.log("Pontuação: " + jogadorAtual.pontuacao);

      encontrou = true;
      break;
    }
  }

  if (encontrou === false) {
    console.log(
      "O jogador " + nomeDesejado +
      " não faz parte da nossa equipe."
    );
  }
}

while (continuar === true) {
  mostrarMenu();

  let opcao = prompt("Digite sua opção: ");

  if (opcao === "1") {
    cadastrarJogador();

  } else if (opcao === "2") {
    deletarJogador();

  } else if (opcao === "3") {
    mostrarEquipe();

  } else if (opcao === "4") {
    calculoDaMedia();

  } else if (opcao === "5") {
    atualizarPontuacao();

  } else if (opcao === "6") {
    buscarJogador();

  } else if (opcao === "7") {
    continuar = false;
    console.log("Sistema encerrado!");

  } else {
    console.log("Opção inválida, digite outra opção...");
  }
        }
