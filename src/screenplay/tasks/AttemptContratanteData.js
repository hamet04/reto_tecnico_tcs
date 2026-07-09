const Click =
  require('../interactions/Click')

const Fill =
  require('../interactions/Fill')

const SoatTargets =
  require('../targets/SoatTargets')

// A diferencia de FillContratanteData, no espera navegar a planes:
// se usa cuando se espera que la validacion de DNI/correo bloquee el envio.
class AttemptContratanteData {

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

    await actor.page.waitForTimeout(2000)
  }
}

module.exports = AttemptContratanteData
