 let contador = 0;

 const valorDisplay = document.querySelector('#valor-contador');
 const btnAdicionar = document.querySelector('#btn-adicionar');
 const btnSubtrair = document.querySelector('#btn-subtrair');

 btnAdicionar.onclick = function() {
    contador++; // Incrementa na variável
    valorDisplay.innerText = contador; // Atualiza o valor em tela
 }

 btnSubtrair.onclick = function() {
    contador--; //Decrementa a variável
    valorDisplay.innerText = contador; // Atualiza o valor em tela
 }

 const inputNome = document.querySelector('#nome');
 const btnEnviar = document.querySelector('#btn-enviar');
 const feedback = document.querySelector('#feedback-msg');

 btnEnviar.onclick = function(event) {
    event.preventDefault(); // IMPORTANTE: Impede o recarregamento da página

    const nomeDigitado = inputNome.value; // value é para pegar o valor do input
    
    if (nomeDigitado === '') {
        feedback.innerText =  'Erro! O campo nome não pode estar vazio!';
        feedback.style.color = 'red'; // Trocando a cor
    } else {
        feedback.innerText = 'Formulário enviado com sucesso!';
        feedback.style.color = 'green';
    }
 }