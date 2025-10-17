let intentos = 0;
const usuarios = {
  "abogado": { pass: "Abogado@123", rol: "abogado" },
  "admin": { pass: "Admin@123", rol: "administrador" },
  "asistente": { pass: "Asistente@123", rol: "asistente" }
};

document.getElementById("btnLogin").addEventListener("click", login);
document.getElementById("recuperarLink").addEventListener("click", recuperar);

function login() {
  const user = document.getElementById('usuario').value.trim();
  const pass = document.getElementById('password').value.trim();
  const msg = document.getElementById('mensaje');

  if (!user || !pass) {
    msg.textContent = "Debe completar todos los campos.";
    return;
  }

  if (usuarios[user] && usuarios[user].pass === pass) {
    localStorage.setItem("usuario", user);
    localStorage.setItem("rol", usuarios[user].rol);
    window.location.href = "../pantalla2-panel/panel.html";
  } else {
    intentos++;
    msg.textContent = "Usuario o contraseña incorrectos.";
    if (intentos >= 5) {
      msg.textContent = "Cuenta bloqueada por 5 minutos.";
      document.querySelector("button").disabled = true;
      setTimeout(() => {
        intentos = 0;
        document.querySelector("button").disabled = false;
        msg.textContent = "";
      }, 300000);
    }
  }
}

function recuperar() {
  const dni = prompt("Ingrese su DNI o correo electrónico para recuperar la contraseña:");
  if (dni) {
    document.getElementById("mensaje").textContent =
      "Comuníquese con el abogado o administrador para recuperar el acceso.";
  }
}
