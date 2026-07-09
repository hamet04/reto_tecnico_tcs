const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'

// Formato de placa vehicular peruana para autos: 3 letras + 3 numeros (ABC123).
function randomPlate(){

  let plate = ''

  for (let i = 0; i < 3; i++){

    plate += LETTERS[
      Math.floor(Math.random() * LETTERS.length)
    ]
  }

  for (let i = 0; i < 3; i++){

    plate += Math.floor(Math.random() * 10)
  }

  return plate
}

module.exports = { randomPlate }
