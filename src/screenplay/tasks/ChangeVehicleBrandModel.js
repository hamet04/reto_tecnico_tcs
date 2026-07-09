const Click =
  require('../interactions/Click')

const Type =
  require('../interactions/Type')

const SelectOption =
  require('../interactions/SelectOption')

const SoatTargets =
  require('../targets/SoatTargets')

class ChangeVehicleBrandModel {

  constructor(brand,model){

    this.brand = brand
    this.model = model
  }

  async selectFromDropdown(actor,fieldLocator,searchText){

    await actor.attemptsTo(
      Click.on(fieldLocator)
    )

    await actor.page.waitForTimeout(400)

    await actor.attemptsTo(
      Type.into(
        SoatTargets.DROPDOWN_SEARCH_INPUT,
        searchText
      )
    )

    await actor.page.waitForTimeout(500)

    await actor.attemptsTo(
      SelectOption.labeled(searchText)
    )

    await actor.page.waitForTimeout(500)
  }

  async performAs(actor){

    await actor.attemptsTo(
      Click.on(SoatTargets.EDITAR_VEHICULO_BUTTON)
    )

    await actor.page.waitForTimeout(600)

    await this.selectFromDropdown(
      actor,
      SoatTargets.MARCA_FIELD,
      this.brand
    )

    await this.selectFromDropdown(
      actor,
      SoatTargets.MODELO_FIELD,
      this.model
    )

    await actor.attemptsTo(
      Click.on(SoatTargets.GUARDAR_CAMBIOS_BUTTON)
    )

    await actor.page.waitForTimeout(1500)
  }
}

module.exports = ChangeVehicleBrandModel
