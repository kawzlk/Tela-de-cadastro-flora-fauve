
 function qualquercoisa() {
  event.preventDefault();
    let  nome = document.getElementById('nome').value.trim();
    let  email = document.getElementById('email').value.trim();
    let  senha = document.getElementById('senha').value.trim();
    let  confirmarsenha = document.getElementById('confirmarsenha').value.trim();
 
  
    if (nome == "" || email == "" || senha == "" ||confirmarsenha == "") {
        alert("Dados inseridos são invalidos");
        return;    
    }
    if (senha.length <8) {
        alert("Senha invalida menor de 8 digitos");
        return;
    }
    if (confirmarsenha !== senha){
        alert("Senha invalida");
        return;
    }

    let listaDeUsuarios = JSON.parse(localStorage.getItem("DadosUser"))  || [];
    let user = {
        nome: nome,
        email: email,
        senha: senha
    
    } 
    listaDeUsuarios.push(user);
    localStorage.setItem("DadosUser", JSON.stringify(listaDeUsuarios));
     alert("Dados Enviados com Sucesso");
 }
