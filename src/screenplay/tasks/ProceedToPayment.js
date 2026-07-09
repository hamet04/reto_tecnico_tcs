const Click =
  require('../interactions/Click')

const HideElement =
  require('../interactions/HideElement')

const SoatTargets =
  require('../targets/SoatTargets')

class ProceedToPayment {

  async performAs(actor){

    await actor.attemptsTo(
      Click.on(SoatTargets.CONTINUAR_PLAN_BUTTON)
    )

    await actor.page.waitForFunction(
      () => !location.pathname.endsWith('/planes'),
      { timeout: 30000 }
    )

    await actor.page.waitForTimeout(1000)

    await actor.attemptsTo(
      HideElement.matchingText(
        SoatTargets.PAYMENT_LOADING_TEXT
      )
    )
  }
}

module.exports = ProceedToPayment
