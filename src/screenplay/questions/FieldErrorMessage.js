const SoatTargets =
  require('../targets/SoatTargets')

class FieldErrorMessage {

  async answeredBy(actor){

    return await actor.page
      .locator(SoatTargets.FIELD_ERROR_MESSAGE)
      .first()
      .textContent()
  }
}

module.exports = FieldErrorMessage
