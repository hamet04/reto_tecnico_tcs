const Screenshot =
  require('../interactions/Screenshot')

const SoatTargets =
  require('../targets/SoatTargets')

class CaptureSummaryScreenshot {

  constructor(fileName){

    this.fileName = fileName
  }

  async performAs(actor){

    await actor.attemptsTo(

      Screenshot.of(
        SoatTargets.RESUMEN_PANEL,
        `reports/screenshots/${this.fileName}`
      )
    )
  }
}

module.exports = CaptureSummaryScreenshot
