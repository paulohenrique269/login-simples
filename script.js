function login(){
  var usuario=document.getElementById("usuario").value;
  var senha=document.getElementById("senha").value;
  var mensagem=document.getElementById("mensagem");

  if(usuario=="adm" && senha=="3902"){
    mensagem.style.color= "green";
    mensagem.innerHTML="login efetuado com sucesso";
  
  }else{
    mensagem.style.color="red";
    mensagem.innerHTML="usuario ou senha incorretos";
   }
}