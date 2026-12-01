//constante com todos os caracteres de senha:
const caracteres = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-"

//funcao que chama quando a pessoa clica no botao gerar senha
function gerarSenha(){

  //pega o valor digitado no input
  const quantidade = document.getElementById("quantidade").value

  //validacao: se a quantidade for menor que 1 ou vazia
  if(quantidade < 1){
    mostrarMensagem("Informe uma quantidade válida de caracteres")
      return
  }
  //variavel que vai guardar a senha. comeca sem nada e vai crescendo
  //usei let porque o valor dela muda dentro da repeticao
  let senha = ""

  //repeticao: roda uma vez para cada caractere da senha
  //i comeca em 0 e vai ate quantidade -1
  // Se quantidade = 12, o laço roda 12 vezes
  for(let i = 0; i<quantidade; i++){
    const aleatorio = Math.floor(Math.random() * caracteres.length)

    //charAt pega o caractere que esta naquela posicao do texto.
    //+= adiciona esse caractere no final da senha.
    senha += caracteres.charAt(aleatorio)
  }

  //mostra a senha pronta no input de texto (id="senha")
  document.getElementById("senha").value = senha
  mostrarMensagem("Senha gerada")
}
function copiar(){
  const valor = document.getElementById("senha").value
  if(valor){
    navigator.clipboard.writeText(valor)
    mostrarMensagem("Senha Copiada")
  }else{
    mostrarMensagem("Nenhuma senha foi gerada")
  }
}
function mostrarMensagem(texto){
  document.getElementById("mensagem").innerHTML = texto
}
