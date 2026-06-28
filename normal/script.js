  function feedbackQuiz(num, isCorrect) {
    let span = document.getElementById(`q${num}-feedback`);
    if (isCorrect) {
      span.innerHTML = ' ✅ Correto!';
      span.style.color = 'green';
    } else {
      span.innerHTML = ' ❌ Errado. Tente de novo!';
      span.style.color = 'red';
    }
  }

  function enviarDesafio() {
    let texto = document.getElementById('desafioAlgoritmo').value.trim();
    if (texto === "") {
      alert("Escreva seu algoritmo antes de enviar!");
    } else {
      alert("Parabéns! Você criou um algoritmo como Ada Lovelace. Mostre para a turma!");
    }
  }

  
/* ==========================================
   LÓGICA DO JOGO DE PROGRAMAÇÃO EM BLOCOS
   ========================================== */

let nivelAtual = 1;

// Base de dados contendo a configuração estrita dos 3 níveis
const dadosNiveis = {
  1: {
    instrucao: "Inspirado em Ada Lovelace, ordene os blocos para montar uma sequência linear básica que represente a pintura de uma tela de arte:",
    gabarito: ["b1-1", "b1-2", "b1-3", "b1-4", "b1-5"],
    blocos: [
      { id: "b1-3", texto: "Escolher uma cor", classe: "" },
      { id: "b1-errado1", texto: "Beber água", classe: "" },
      { id: "b1-1", texto: "Início", classe: "" },
      { id: "b1-5", texto: "Fim", classe: "" },
      { id: "b1-2", texto: "Pegar o pincel", classe: "" },
      { id: "b1-4", texto: "Pintar a tela", classe: "" }
    ]
  },
  2: {
    instrucao: "Subindo o nível! Use estruturas condicionais (Se / Senão) para guiar o computador a escolher o instrumento musical correto com base na nota captada:",
    gabarito: ["b2-1", "b2-2", "b2-3", "b2-4", "b2-5", "b2-6", "b2-7", "b2-8"],
    blocos: [
      { id: "b2-3", texto: "Se a nota for aguda", classe: "bloco-controle" },
      { id: "b2-1", texto: "Início", classe: "" },
      { id: "b2-7", texto: "FimSe", classe: "bloco-controle" },
      { id: "b2-errado1", texto: "Tocar guitarra", classe: "" },
      { id: "b2-5", texto: "Senão", classe: "bloco-controle" },
      { id: "b2-2", texto: "Ouvir uma nota musical", classe: "" },
      { id: "b2-8", texto: "Fim", classe: "" },
      { id: "b2-4", texto: "Tocar o piano", classe: "" },
      { id: "b2-errado2", texto: "Se a nota for azul", classe: "bloco-controle" },
      { id: "b2-6", texto: "Tocar o tambor", classe: "" }
    ]
  },
  3: {
    instrucao: "Desafio Final! Ada acreditava no potencial das máquinas de gerar poesia. Arrume o laço de repetição (Enquanto) para processar as linhas do poema automáticas:",
    gabarito: ["b3-1", "b3-2", "b3-3", "b3-4", "b3-5", "b3-6", "b3-7", "b3-8", "b3-9", "b3-10", "b3-11", "b3-12"],
    blocos: [
      { id: "b3-5", texto: "Escrever uma linha do poema", classe: "" },
      { id: "b3-1", texto: "Início", classe: "" },
      { id: "b3-9", texto: "Exibir obra de arte", classe: "" },
      { id: "b3-3", texto: "Definir versos feitos = 0", classe: "" },
      { id: "b3-11", texto: "Salvar arquivo", classe: "" },
      { id: "b3-7", texto: "FimEnquanto", classe: "bloco-controle" },
      { id: "b3-errado1", texto: "Repetir para sempre", classe: "bloco-controle" },
      { id: "b3-4", texto: "Enquanto versos feitos < total de versos", classe: "bloco-controle" },
      { id: "b3-2", texto: "Definir total de versos = 4", classe: "" },
      { id: "b3-8", texto: "Mostrar 'Poema Concluído!'", classe: "" },
      { id: "b3-10", texto: "Parabenizar o poeta", classe: "" },
      { id: "b3-6", texto: "Somar 1 aos versos feitos", classe: "" },
      { id: "b3-errado2", texto: "Apagar poema", classe: "" },
      { id: "b3-12", texto: "Fim", classe: "" }
    ]
  }
};

// Gerenciamento e renderização do estado das fases
function carregarFase(fase) {
  const dados = dadosNiveis[fase];
  
  document.getElementById('label-nivel').innerText = `Nível ${fase}/3`;
  document.getElementById('instrucao-nivel').innerText = dados.instrucao;
  
  document.getElementById('construcao').innerHTML = "";
  const banco = document.getElementById('banco');
  banco.innerHTML = "";

  dados.blocos.forEach(bloco => {
    const elementoBloco = document.createElement('div');
    elementoBloco.className = `bloco-programacao ${bloco.classe}`;
    elementoBloco.draggable = true;
    elementoBloco.id = bloco.id;
    elementoBloco.innerText = bloco.texto;
    
    elementoBloco.addEventListener('dragstart', arrastar);
    banco.appendChild(elementoBloco);
  });
}

// Manipulação do Drag and Drop nativo do HTML5
function permitirSoltar(ev) {
  ev.preventDefault();
}

function arrastar(ev) {
  ev.dataTransfer.setData("text/plain", ev.target.id);
}

function soltar(ev) {
  ev.preventDefault();
  const idElemento = ev.dataTransfer.getData("text/plain");
  const elementoArrastado = document.getElementById(idElemento);
  let destino = ev.target;
  
  // Impede desalinhamentos forçando o bloco a se anerar no container pai correto
  if (destino.classList.contains('bloco-programacao')) {
    destino.parentNode.appendChild(elementoArrastado);
  } else {
    destino.appendChild(elementoArrastado);
  }
}

// Mecanismo de checagem sequencial e reset de progresso (Game Over localizado)
function verificarAlgoritmo() {
  const areaConstrucao = document.getElementById('construcao');
  const blocosMontados = areaConstrucao.querySelectorAll('.bloco-programacao');
  const gabaritoFase = dadosNiveis[nivelAtual].gabarito;
  
  let validacaoSucesso = true;

  if (blocosMontados.length !== gabaritoFase.length) {
    validacaoSucesso = false;
  } else {
    blocosMontados.forEach((bloco, idx) => {
      if (bloco.id !== gabaritoFase[idx]) {
        validacaoSucesso = false;
      }
    });
  }

  if (validacaoSucesso) {
    if (nivelAtual < 3) {
      alert(`🎉 Fantástico! Você estruturou a lógica do Nível ${nivelAtual} perfeitamente. Preparado para o próximo?`);
      nivelAtual++;
      carregarFase(nivelAtual);
    } else {
      alert("🏆 Sensacional! Você desvendou todos os 3 níveis da lógica algorítmica de Ada Lovelace!");
    }
  } else {
    alert(`❌ Algoritmo incorreto! Houve uma falha de execução e o Nível ${nivelAtual} reiniciou.`);
    carregarFase(nivelAtual);
  }
}

// Inicializa a primeira fase assim que o documento HTML estiver pronto
document.addEventListener("DOMContentLoaded", () => {
  carregarFase(1);
});