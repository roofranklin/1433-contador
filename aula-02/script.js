 let contador = 0;

 const valorDisplay = document.querySelector('#valor-contador');
 const btnAdicionar = document.querySelector('#btn-adicionar');
 const btnSubtrair = document.querySelector('#btn-subtrair');

 function atualizarDisplayContador () {
   valorDisplay.innerText = contador;
   if (contador < 0) {
      valorDisplay.style.color = 'red';
   } else {
      valorDisplay.style.color = 'green';
   }
 }

 btnAdicionar.addEventListener('click', function (){
   contador++;
   atualizarDisplayContador();
 });

 btnSubtrair.addEventListener('click', function(){
   contador--;
   atualizarDisplayContador();
 })

 atualizarDisplayContador(); // Chama a função na inicialização

// FORMULARIO
const form = document.querySelector('#cadastroForm');
const nomeCompleto = document.querySelector('#nomeCompleto');
const listaUsuarios = document.querySelector('#lista-usuarios');

form.addEventListener('submit', function(event){
   event.preventDefault(); // Evita o envio padrão de formulário recarregando a página  
   const email = document.getElementById('email');
   const senha = document.getElementById('senha');
   const dataNascimento = document.querySelector('#dataNascimento'); // Para mostar que com query selector também está correto
   const termos = document.getElementById('termos');
   const mensagem = document.getElementById('mensagem');

   nomeCompleto.addEventListener('input', function(){
      if (nomeCompleto.value.trim() === '') {
         nomeCompleto.classList.add('input-error');
         nomeCompleto.classList.remove('input-success');
      } else {
         nomeCompleto.classList.add('input-success');
         nomeCompleto.classList.remove('input-error');
      }
   });

   mensagem.textContent = ''; // Limpa a mensagem anterior
   mensagem.style.color = 'red'; // Cor padrão para erros

   const nomeDigitado = nomeCompleto.value;
   
   if (nomeDigitado.trim() === '') {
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
   // 1- Criar o LI
   const novoLista = document.createElement('li');

   // 2- Configurar o LI
   novoLista.textContent = `Nome: ${nomeDigitado}`;

   // 3- Anexar o LI ao elemento pai UL
   listaUsuarios.appendChild(novoLista);

   // Limpa o campo após o envio
   nomeCompleto.value = '';
   nomeCompleto.classList.remove('input-success') // Reseta a classe
})










//  F {
//    const nomeCompleto = document.getElementById('nomeCompleto');
//    const email = document.getElementById('email');
//    const senha = document.getElementById('senha');
//    const dataNascimento = document.querySelector('#dataNascimento'); // Para mostar que com query selector também está correto
//    const termos = document.getElementById('termos');
//    const mensagem = document.getElementById('mensagem');



//  }