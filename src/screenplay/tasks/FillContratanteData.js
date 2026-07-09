const Click =
  require('../interactions/Click')

const Fill =
  require('../interactions/Fill')

const SoatTargets =
  require('../targets/SoatTargets')

class FillContratanteData {

  constructor(dni,email){

    this.dni = dni
    this.email = email
  }

  async performAs(actor){

    await actor.attemptsTo(
      Fill.field(SoatTargets.DNI_INPUT,this.dni)
    )

    await actor.page.waitForTimeout(600)

    await actor.attemptsTo(
      Fill.field(SoatTargets.EMAIL_INPUT,this.email)
    )

    await actor.page.waitForTimeout(600)

    // Sin el blur + espera, el formulario a veces valida con el
    // estado anterior (DNI/email vacios) y bloquea el envio.
    await actor.page
      .locator(SoatTargets.EMAIL_INPUT)
      .blur()

    await actor.page.waitForTimeout(600)

    await actor.page.check(
      SoatTargets.ACCEPT_POLICIES_CHECKBOX
    )

    await actor.page.waitForTimeout(1000)

    await actor.attemptsTo(
      Click.on(SoatTargets.IR_A_PLANES_BUTTON)
    )

    await actor.page.waitForURL(
      '**/cotizacion/planes',
      { timeout: 20000 }
    )
  }
}

module.exports = FillContratanteData
