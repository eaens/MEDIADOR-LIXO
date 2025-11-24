const emailCorreto = "admin@example.com";
const senhaCorreta = "123456";

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value;
  const senha = document.getElementById("senha").value;

  if (email === emailCorreto && senha === senhaCorreta) {
    alert("Login realizado com sucesso!");
    window.location.href = "pagina2.html"; // ou dashboard.html
  } else {
    alert("Email ou senha incorretos!");
  }
});
