const Fill =
  require('../interactions/Fill')

const Click =
  require('../interactions/Click')

const SoatTargets =
  require('../targets/SoatTargets')

// A diferencia de QuoteByPlate, no espera navegar: se usa cuando
// se espera que la validacion bloquee el envio (placa vacia/invalida).
class AttemptQuoteByPlate {

  constructor(plate){

    this.plate = plate
  }

  async performAs(actor){

    await actor.attemptsTo(

      Fill.field(
        SoatTargets.PLATE_INPUT,
        this.plate
      ),

      Click.on(
        SoatTargets.COTIZAR_AHORA_BUTTON
      )
    )

    await actor.page.waitForTimeout(1500)
  }
}

module.exports = AttemptQuoteByPlate
