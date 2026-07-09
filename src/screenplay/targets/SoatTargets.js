module.exports = {

  PLATE_INPUT: '#plate',

  COTIZAR_AHORA_BUTTON:
    'button:has-text("COTIZAR AHORA"):visible',

  VEHICLE_NAME: 'h5.font-medium:visible',

  EDITAR_VEHICULO_BUTTON:
    'text=Editar >> nth=0',

  MARCA_FIELD: '#make',

  MODELO_FIELD: '#model',

  DROPDOWN_SEARCH_INPUT:
    '.box-option-select:visible input[placeholder="buscar"]',

  GUARDAR_CAMBIOS_BUTTON:
    'button:has-text("Guardar cambios")',

  PLAN_SELECT_BUTTON: '.select-plan-button',

  CONTINUAR_PLAN_BUTTON:
    'button:has-text("CONTINUAR CON")',

  PAYMENT_LOADING_TEXT: 'Cargando pasarela de pago',

  RESUMEN_PANEL: '.box-soat-flux',

  RESUMEN_PLAN_PRICE:
    '.box-soat-flux span.soat-text-secondary',

  RESUMEN_PLAN_NAME:
    '.box-soat-flux p.text-tertiary.font-medium',

  RESUMEN_VEHICLE_LINE:
    '.box-soat-flux h4.uppercase.capitalize',

  RESUMEN_PLACA_VALUE:
    '//*[contains(@class,"box-soat-flux")]//span[text()="Placa"]/following-sibling::span[1]',

  CONFIRMATION_MESSAGE:
    '//div[contains(@class,"notification-top")]',

  DOCUMENTO_HEADING: 'h1',

  OTRA_PLACA_NO_RADIO:
    'input[type="radio"][value="no"]',

  DROPDOWN_ITEM_VISIBLE:
    '.dropdown-list:visible .dropdown-item',

  CONTINUAR_DOCUMENTO_BUTTON:
    'button:has-text("CONTINUAR"):visible',

  DNI_INPUT: 'input.rounded-left-0',

  EMAIL_INPUT: 'input[type="email"]',

  ACCEPT_POLICIES_CHECKBOX: 'input[type="checkbox"]',

  IR_A_PLANES_BUTTON:
    'button:has-text("IR A PLANES")',

  // Mismo estilo de error (span.text-red-500) en placa, cupon,
  // DNI y correo: un solo selector generico sirve para los 4.
  FIELD_ERROR_MESSAGE: 'span.text-red-500',

  CUPON_CHECKBOX: '#cupon',

  // El formulario manual de placa no registrada no usa ids;
  // los campos solo se identifican por su <label> asociado.
  inputByLabel(label){

    return `//label[text()="${label}"]/preceding-sibling::input`
  }
}
