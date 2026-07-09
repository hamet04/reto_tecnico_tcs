const {
  Given,
  When,
  Then
} = require('@cucumber/cucumber')

const assert =
  require('assert')

const Actor =
  require('../screenplay/actors/Actor')

const testContext =
  require('../utils/testContext')

const { randomPlate } =
  require('../utils/plateGenerator')

const SoatTargets =
  require('../screenplay/targets/SoatTargets')

const NavigateToSoat =
  require('../screenplay/tasks/NavigateToSoat')

const QuoteByPlate =
  require('../screenplay/tasks/QuoteByPlate')

const AttemptQuoteByPlate =
  require('../screenplay/tasks/AttemptQuoteByPlate')

const ApplyInvalidCoupon =
  require('../screenplay/tasks/ApplyInvalidCoupon')

const QuoteWithUnregisteredPlate =
  require('../screenplay/tasks/QuoteWithUnregisteredPlate')

const FillVehicleDocumentForm =
  require('../screenplay/tasks/FillVehicleDocumentForm')

const FillContratanteData =
  require('../screenplay/tasks/FillContratanteData')

const AttemptContratanteData =
  require('../screenplay/tasks/AttemptContratanteData')

const ChangeVehicleBrandModel =
  require('../screenplay/tasks/ChangeVehicleBrandModel')

const SelectPlanByIndex =
  require('../screenplay/tasks/SelectPlanByIndex')

const ProceedToPayment =
  require('../screenplay/tasks/ProceedToPayment')

const CaptureSummaryScreenshot =
  require('../screenplay/tasks/CaptureSummaryScreenshot')

const VehicleName =
  require('../screenplay/questions/VehicleName')

const PlanPrices =
  require('../screenplay/questions/PlanPrices')

const ContinuarButtonText =
  require('../screenplay/questions/ContinuarButtonText')

const PurchaseSummary =
  require('../screenplay/questions/PurchaseSummary')

const ConfirmationMessage =
  require('../screenplay/questions/ConfirmationMessage')

const DocumentFormHeading =
  require('../screenplay/questions/DocumentFormHeading')

const FieldErrorMessage =
  require('../screenplay/questions/FieldErrorMessage')

let actor
let plate
let initialVehicleName
let selectedPlan

function cheapestOf(prices){

  return prices
    .map((plan,index) => ({ ...plan, index }))
    .sort((a,b) => a.price - b.price)[0]
}

Given(
  'el usuario cotiza un SOAT con la placa {string}',

  async function(plateNumber){

    plate = plateNumber

    actor =
      new Actor(
        testContext.page
      )

    await actor.attemptsTo(

      NavigateToSoat.page(),

      new QuoteByPlate(plate)
    )

    initialVehicleName =
      await actor.asks(
        new VehicleName()
      )
  }
)

When(
  'el usuario cambia la marca a {string} y el modelo a {string}',

  async function(brand,model){

    await actor.attemptsTo(

      new ChangeVehicleBrandModel(
        brand,
        model
      )
    )
  }
)

Then(
  'el vehiculo mostrado debe ser {string}',

  async function(expected){

    const vehicleName =
      await actor.asks(
        new VehicleName()
      )

    assert.strictEqual(
      vehicleName.trim().toUpperCase(),
      expected.toUpperCase()
    )
  }
)

Then(
  'se valida el mensaje de confirmacion {string}',

  async function(expected){

    const message =
      await actor.asks(
        new ConfirmationMessage()
      )

    assert.ok(
      message.trim().includes(expected)
    )
  }
)

When(
  'el usuario selecciona el plan mas economico',

  async function(){

    const prices =
      await actor.asks(
        new PlanPrices()
      )

    selectedPlan =
      cheapestOf(prices)

    await actor.attemptsTo(

      new SelectPlanByIndex(
        selectedPlan.index
      )
    )
  }
)

Then(
  'el plan seleccionado debe ser el de menor precio',

  async function(){

    const buttonText =
      await actor.asks(
        new ContinuarButtonText()
      )

    assert.ok(
      buttonText.includes(`S/${selectedPlan.price}`)
    )
  }
)

When(
  'el usuario selecciona el plan mas economico y continua al pago',

  async function(){

    const prices =
      await actor.asks(
        new PlanPrices()
      )

    selectedPlan =
      cheapestOf(prices)

    await actor.attemptsTo(

      new SelectPlanByIndex(
        selectedPlan.index
      ),

      new ProceedToPayment()
    )
  }
)

Then(
  'la seccion {string} se captura en imagen y los datos del vehiculo coinciden con los ingresados al inicio',

  async function(_section){

    await actor.attemptsTo(

      new CaptureSummaryScreenshot(
        `resumen-compra-${plate}.png`
      )
    )

    const summary =
      await actor.asks(
        new PurchaseSummary()
      )

    const expectedPlaca =
      `${plate.slice(0,3)}-${plate.slice(3)}`.toUpperCase()

    assert.strictEqual(
      summary.placa.toUpperCase(),
      expectedPlaca
    )

    assert.ok(
      summary.vehicle
        .toUpperCase()
        .includes(
          initialVehicleName.trim().toUpperCase()
        )
    )

    assert.ok(
      summary.price
        .replace(/\s/g,'')
        .includes(`S/${selectedPlan.price}`)
    )
  }
)

Given(
  'el usuario cotiza un SOAT con una placa no registrada',

  async function(){

    plate = randomPlate()

    actor =
      new Actor(
        testContext.page
      )

    await actor.attemptsTo(

      NavigateToSoat.page(),

      new QuoteWithUnregisteredPlate(plate)
    )
  }
)

Then(
  'el sistema solicita los datos del vehiculo y contratante',

  async function(){

    const heading =
      await actor.asks(
        new DocumentFormHeading()
      )

    assert.ok(
      heading.includes(
        'Ingresa los datos de tu vehículo y contratante'
      )
    )
  }
)

When(
  'el usuario completa los datos del vehiculo con marca {string} y modelo {string}',

  async function(brand,model){

    await actor.attemptsTo(

      new FillVehicleDocumentForm(
        brand,
        model
      )
    )
  }
)

When(
  'el usuario completa los datos del contratante con dni {string} y correo {string}',

  async function(dni,email){

    await actor.attemptsTo(

      new FillContratanteData(
        dni,
        email
      )
    )
  }
)

Then(
  'el usuario llega a la seleccion de planes con el vehiculo {string}',

  async function(expectedVehicle){

    assert.ok(
      actor.page.url().includes('/cotizacion/planes')
    )

    const vehicleName =
      await actor.asks(
        new VehicleName()
      )

    assert.strictEqual(
      vehicleName.trim().toUpperCase(),
      expectedVehicle.toUpperCase()
    )
  }
)

Given(
  'el usuario ingresa a la pagina de SOAT',

  async function(){

    actor =
      new Actor(
        testContext.page
      )

    await actor.attemptsTo(
      NavigateToSoat.page()
    )
  }
)

When(
  'el usuario ingresa la placa {string} y presiona cotizar ahora',

  async function(plateValue){

    await actor.attemptsTo(
      new AttemptQuoteByPlate(plateValue)
    )
  }
)

When(
  'el usuario ingresa la placa {string} con el cupon {string}',

  async function(plateValue,couponCode){

    await actor.attemptsTo(
      new ApplyInvalidCoupon(plateValue,couponCode)
    )
  }
)

Then(
  'se muestra el mensaje de error {string} y el usuario permanece en la pagina de inicio',

  async function(expectedMessage){

    const message =
      await actor.asks(
        new FieldErrorMessage()
      )

    assert.ok(
      message.trim().includes(expectedMessage)
    )

    assert.ok(
      !actor.page.url().includes('/cotizacion/')
    )
  }
)

When(
  'el usuario intenta completar los datos del contratante con dni {string} y correo {string}',

  async function(dni,email){

    await actor.attemptsTo(

      new AttemptContratanteData(
        dni,
        email
      )
    )
  }
)

Then(
  'se muestra el mensaje de error {string} y el usuario no avanza a planes',

  async function(expectedMessage){

    const message =
      await actor.asks(
        new FieldErrorMessage()
      )

    assert.ok(
      message.trim().includes(expectedMessage)
    )

    assert.ok(
      !actor.page.url().includes('/cotizacion/planes')
    )
  }
)

When(
  'el usuario intenta continuar sin seleccionar la marca del vehiculo',

  async function(){

    await actor.attemptsTo(

      new FillVehicleDocumentForm(
        null,
        null,
        { clickContinuar: false }
      )
    )
  }
)

Then(
  'el boton continuar permanece deshabilitado y el usuario no avanza',

  async function(){

    const buttonClass =
      await actor.page
        .locator(SoatTargets.CONTINUAR_DOCUMENTO_BUTTON)
        .getAttribute('class')

    assert.ok(
      buttonClass.includes('btn-disabled')
    )

    assert.ok(
      !actor.page.url().includes('/cotizacion/planes')
    )
  }
)
