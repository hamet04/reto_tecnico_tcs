const Fill =
  require('../interactions/Fill')

const Click =
  require('../interactions/Click')

const SoatTargets =
  require('../targets/SoatTargets')

class ApplyInvalidCoupon {

  constructor(plate,couponCode){

    this.plate = plate
    this.couponCode = couponCode
  }

  async performAs(actor){

    await actor.attemptsTo(

      Fill.field(
        SoatTargets.PLATE_INPUT,
        this.plate
      ),

      Click.on(SoatTargets.CUPON_CHECKBOX)
    )

    await actor.page.waitForTimeout(500)

    await actor.attemptsTo(

      Fill.field(
        SoatTargets.inputByLabel('Ingresa cupón'),
        this.couponCode
      ),

      Click.on(
        SoatTargets.COTIZAR_AHORA_BUTTON
      )
    )

    await actor.page.waitForTimeout(2000)
  }
}

module.exports = ApplyInvalidCoupon
