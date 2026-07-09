const Fill =
  require('../interactions/Fill')

const Click =
  require('../interactions/Click')

const SoatTargets =
  require('../targets/SoatTargets')

class QuoteWithUnregisteredPlate {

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

    await actor.page.waitForURL(
      '**/cotizacion/documento',
      { timeout: 20000 }
    )

    await actor.page.waitForTimeout(1500)
  }
}

module.exports = QuoteWithUnregisteredPlate
