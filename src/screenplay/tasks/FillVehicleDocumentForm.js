const Click =
  require('../interactions/Click')

const SoatTargets =
  require('../targets/SoatTargets')

class FillVehicleDocumentForm {

  constructor(brand,model,{ clickContinuar = true } = {}){

    this.brand = brand
    this.model = model
    this.clickContinuar = clickContinuar
  }

  async selectFromList(actor,label,searchText,optionText){

    await actor.page.click(
      SoatTargets.inputByLabel(label)
    )

    await actor.page.waitForTimeout(600)

    if (searchText){

      await actor.page.keyboard.type(
        searchText,
        { delay: 60 }
      )

      await actor.page.waitForTimeout(700)
    }

    await actor.page
      .locator(SoatTargets.DROPDOWN_ITEM_VISIBLE, { hasText: optionText })
      .first()
      .click()

    await actor.page.waitForTimeout(700)
  }

  async performAs(actor){

    await actor.attemptsTo(
      Click.on(SoatTargets.OTRA_PLACA_NO_RADIO)
    )

    await actor.page.waitForTimeout(500)

    await this.selectFromList(actor,'Clase',null,'AUTOMOVIL')

    // brand/model son opcionales: sin marca, el combo de Modelo
    // permanece deshabilitado (se usa para el escenario negativo "sin marca").
    if (this.brand){

      await this.selectFromList(actor,'Marca',this.brand,this.brand)
      await this.selectFromList(actor,'Modelo',this.model,this.model)
    }

    await this.selectFromList(actor,'Uso',null,'PARTICULAR')

    await actor.page.fill(
      SoatTargets.inputByLabel('Año'),
      '2020'
    )

    await actor.page.fill(
      SoatTargets.inputByLabel('N° de asientos'),
      '5'
    )

    // El tooltip de ayuda de "N de asientos" queda abierto y
    // bloquea el click de Departamento; se cierra con Escape + click en el titulo.
    await actor.page.keyboard.press('Escape')
    await actor.page.click(SoatTargets.DOCUMENTO_HEADING)
    await actor.page.waitForTimeout(500)

    await this.selectFromList(actor,'Departamento*','LIMA','LIMA')
    await this.selectFromList(actor,'Provincia*','LIMA','LIMA')
    await this.selectFromList(actor,'Distrito*','MIRAFLORES','MIRAFLORES')

    if (!this.clickContinuar){

      return
    }

    await actor.attemptsTo(
      Click.on(SoatTargets.CONTINUAR_DOCUMENTO_BUTTON)
    )

    await actor.page.waitForTimeout(1500)
  }
}

module.exports = FillVehicleDocumentForm
