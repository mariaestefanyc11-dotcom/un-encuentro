const textos = [
  "La historia comienza cuando dos personas que ni siquiera planearon conocerse se encuentran en el instante menos esperado, pero en el momento indicado.",

  "Y si Dios te quita a alguien que nunca imaginaste perder, también puede regalarte a alguien que nunca imaginaste encontrar."
];

const textoElemento = document.getElementById("texto");
const boton = document.getElementById("continuar");
const final = document.getElementById("final");

let indice = 0;

textoElemento.textContent = textos[indice];

boton.addEventListener("click", () => {
  indice++;

  if (indice < textos.length) {
    textoElemento.textContent = textos[indice];
  } else {
    textoElemento.style.display = "none";
    boton.style.display = "none";
    final.classList.remove("oculto");
  }
});
