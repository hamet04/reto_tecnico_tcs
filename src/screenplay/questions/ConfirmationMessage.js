const SoatTargets =
  require('../targets/SoatTargets')

class ConfirmationMessage {

  async answeredBy(actor){

    return await actor.page.textContent(
      SoatTargets.CONFIRMATION_MESSAGE
    )
  }
}

module.exports = ConfirmationMessage
