function jugar() {
  const opciones = ['piedra', 'papel', 'tijera'];
  const jugador = prompt("Elige piedra, papel o tijera").toLowerCase();
  const computadora = opciones[Math.floor(Math.random() * opciones.length)];

  if (!opciones.includes(jugador)) {
    console.log("Opción inválida.");
    return;
  }

  console.log(`Computadora eligió: ${computadora}`);

  if (jugador === computadora) {
    console.log("¡Empate!");
  } else if (
    (jugador === 'piedra' && computadora === 'tijera') ||
    (jugador === 'papel' && computadora === 'piedra') ||
    (jugador === 'tijera' && computadora === 'papel')
  ) {
    console.log("¡Ganaste!");
  } else {
    console.log("Perdiste.");
  }
}

jugar();