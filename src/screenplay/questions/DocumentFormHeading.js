const SoatTargets =
  require('../targets/SoatTargets')

class DocumentFormHeading {

  async answeredBy(actor){

    return await actor.page.textContent(
      SoatTargets.DOCUMENTO_HEADING
    )
  }
}

module.exports = DocumentFormHeading
