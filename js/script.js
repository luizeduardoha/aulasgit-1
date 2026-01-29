let textoOriginal = "Clique no botão para mudar o texto";
let textoAlterado = "Texto alterado com JavaScript!";

function alterarTexto() {
  const mensagem = document.getElementById("mensagem");

  if (mensagem.innerText === textoOriginal) {
    mensagem.innerText = textoAlterado;
  } else {
    mensagem.innerText = textoOriginal;
  }
}