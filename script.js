document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();


    const email = document.getElementById("email").value;
    const senha = document.getElementById("password").value;


    const userEmail = "admin@gmail.com";
    const userSenha = "12345";


    if (email === userEmail && senha === userSenha) {
        alert("Login efetuado com sucesso!");
        window.location.href = "galeria.html";
    } else {
        alert("E-mail ou senha incorretos!");
    }
});



