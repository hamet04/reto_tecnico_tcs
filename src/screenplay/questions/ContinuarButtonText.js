const SoatTargets =
  require('../targets/SoatTargets')

class ContinuarButtonText {

  async answeredBy(actor){

    return await actor.page
      .locator(SoatTargets.CONTINUAR_PLAN_BUTTON)
      .textContent()
  }
}

module.exports = ContinuarButtonText
