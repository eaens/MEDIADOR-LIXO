// Configuração Firebase
const firebaseConfig = {
  apiKey: "AIzaSyDwkhf5sfTqRN_EJbvMJNULbl_-JKsq_DM",
  authDomain: "medidor-de-lixo.firebaseapp.com",
  projectId: "medidor-de-lixo",
  storageBucket: "medidor-de-lixo.firebasestorage.app",
  messagingSenderId: "31899669806",
  appId: "1:31899669806:web:f3899bac85d57275af56bf",
  measurementId: "G-E8QZBCXS0D",
};

firebase.initializeApp(firebaseConfig);

// Função de login
async function login(event) {
  event.preventDefault();

  const email = document.getElementById("login-email").value;
  const senha = document.getElementById("login-password").value;

  try {
    const userCredential = await firebase
      .auth()
      .signInWithEmailAndPassword(email, senha);

    alert("Login bem-sucedido!");
    window.location.href = "aluno.html"; // Redireciona para a tela principal
  } catch (error) {
    alert("Email ou senha incorretos");
    console.error(error.message);
  }
}

// Ativa o login quando clicar em Entrar
document.getElementById("login-form").addEventListener("submit", login);
