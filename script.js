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


 function validarFormulario() {
   const nomeCompleto = document.getElementById('nomeCompleto');
   const email = document.getElementById('email');
   const senha = document.getElementById('senha');
   const dataNascimento = document.querySelector('#dataNascimento'); // Para mostar que com query selector também está correto
   const termos = document.getElementById('termos');
   const mensagem = document.getElementById('mensagem');

   mensagem.textContent = ''; // Limpa a mensagem anterior
   mensagem.style.color = 'red'; // Cor padrão para erros
   
   if (nomeCompleto.value.trim() === '') {
      mensagem.textContent = 'O campo nome completo não pode estar vazio!';
      return;
   }

   if (!email.value.includes('@')){
      mensagem.textContent = 'O campo e-mail deve incluir o caractere @.';
      return;
   }

   if (senha.value.length < 8) {
      mensagem.textContent = 'A senha deve ter no mínimo 8 caracteres.';
      return;
   }

   if (dataNascimento.value === '') {
      mensagem.textContent = 'O campo data de nascimento não pode estar em branco.';
      return;
   }

   if (!termos.checked) {
      mensagem.textContent = 'Você precisa aceitar os termos!';
      return;
   }

   mensagem.textContent = 'Cadastro enviado com sucesso!';
   mensagem.style.color = 'green';

 }