const SoatTargets =
  require('../targets/SoatTargets')

class VehicleName {

  async answeredBy(actor){

    return await actor.page
      .locator(SoatTargets.VEHICLE_NAME)
      .first()
      .textContent()
  }
}

module.exports = VehicleName
