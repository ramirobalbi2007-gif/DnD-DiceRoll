// Obtener elementos del DOM
const resultText = document.getElementById("resultText");
const historyList = document.getElementById("historyList");

// Crear audio para tirar dado
const diceSound = new Audio('dice-roll.mp3'); // bajate un sonido corto de dado

function rollDice(sides) {
  const quantity = parseInt(document.getElementById("quantity").value) || 1;
  const modifier = parseInt(document.getElementById("modifier").value) || 0;

  let total = 0;
  let rolls = [];

  for (let i = 0; i < quantity; i++) {
    let roll = Math.floor(Math.random() * sides) + 1;
    rolls.push(roll);
    total += roll;
  }

  total += modifier;

  // Detectar crítico/fallo crítico
  let criticalText = "";
  let color = "#f5f1e0"; // normal
  if (sides === 20 && rolls.includes(20)) {
    criticalText = " 🎉 CRÍTICO!";
    color = "#ffd700"; // dorado
  }
  if (sides === 20 && rolls.includes(1)) {
    criticalText = " 💀 FALLO CRÍTICO!";
    color = "#ff4d4d"; // rojo
  }

  // Mostrar resultado
  resultText.textContent = `Resultado: ${total}${criticalText} (tiradas: ${rolls.join(", ")})`;
  resultText.style.color = color;

  // Animación simple: parpadeo
  resultText.style.transform = "scale(1.2)";
  setTimeout(() => {
    resultText.style.transform = "scale(1)";
  }, 200);

  // Agregar al historial
  const li = document.createElement("li");
  li.textContent = `${new Date().toLocaleTimeString()} → d${sides} x${quantity} +${modifier} = ${total}`;
  historyList.prepend(li);

  // Vibración (solo móvil)
  if (navigator.vibrate) navigator.vibrate(100);

  // Reproducir sonido
  diceSound.currentTime = 0;
  diceSound.play();
}