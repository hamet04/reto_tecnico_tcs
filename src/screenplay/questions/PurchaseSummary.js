const SoatTargets =
  require('../targets/SoatTargets')

class PurchaseSummary {

  async answeredBy(actor){

    const [price,planName,vehicle,placa] =
      await Promise.all([

        actor.page
          .locator(SoatTargets.RESUMEN_PLAN_PRICE)
          .first()
          .textContent(),

        actor.page
          .locator(SoatTargets.RESUMEN_PLAN_NAME)
          .first()
          .textContent(),

        actor.page
          .locator(SoatTargets.RESUMEN_VEHICLE_LINE)
          .first()
          .textContent(),

        actor.page.textContent(
          SoatTargets.RESUMEN_PLACA_VALUE
        )
      ])

    return {
      price: price.trim(),
      planName: planName.trim(),
      vehicle: vehicle.trim(),
      placa: placa.trim()
    }
  }
}

module.exports = PurchaseSummary
