Feature: Cotizador SOAT Digital Interseguro

@regresion @soat @actualizacion
  Scenario Outline: Validar actualizacion de datos del vehiculo
    Given el usuario cotiza un SOAT con la placa "<placa>"
    When el usuario cambia la marca a "<marca>" y el modelo a "<modelo>"
    Then el vehiculo mostrado debe ser "<vehiculoEsperado>"
    * se valida el mensaje de confirmacion "<mensajeConfirmacion>"

    Examples:
      | placa  | marca     | modelo   | vehiculoEsperado     | mensajeConfirmacion                                   |
      | ABC123 | TOYOTA    | COROLLA  | TOYOTA COROLLA       | ¡Listo! Los datos del vehículo han sido actualizados. |
      | HC1998 | AB MOTORS | AB 110-8 | AB MOTORS AB 110-8   | ¡Listo! Los datos del vehículo han sido actualizados. |

@regresion @soat @planEconomico
  Scenario Outline: Validar eleccion del seguro mas economico
    Given el usuario cotiza un SOAT con la placa "<placa>"
    When el usuario selecciona el plan mas economico
    Then el plan seleccionado debe ser el de menor precio

    Examples:
      | placa  |
      | ABC123 |
      | HC1998 |

@regresion @soat @resumen
  Scenario Outline: Validar los datos del resumen de compra
    Given el usuario cotiza un SOAT con la placa "<placa>"
    When el usuario selecciona el plan mas economico y continua al pago
    Then la seccion "Resumen de tu Compra" se captura en imagen y los datos del vehiculo coinciden con los ingresados al inicio

    Examples:
      | placa  |
      | HC1998 |
      | ABC123 |
      

@regresion @soat @placaNoRegistrada
  Scenario Outline: Cotizar con una placa no registrada
    Given el usuario cotiza un SOAT con una placa no registrada
    Then el sistema solicita los datos del vehiculo y contratante
    When el usuario completa los datos del vehiculo con marca "<marca>" y modelo "<modelo>"
    And el usuario completa los datos del contratante con dni "<dni>" y correo "<correo>"
    Then el usuario llega a la seleccion de planes con el vehiculo "<vehiculoEsperado>"

    Examples:
      | marca  | modelo  | dni      | correo                 | vehiculoEsperado |
      | TOYOTA | COROLLA | 75275113 | correoprueba@gmail.com | TOYOTA COROLLA   |
      | AIL    | M-325   | 75075811 | correotest@gmail.com   | AIL M-325        |

@regresion @soat @negativo @placaInvalida
  Scenario Outline: Cotizar con placa vacia o con formato invalido
    Given el usuario ingresa a la pagina de SOAT
    When el usuario ingresa la placa "<placa>" y presiona cotizar ahora
    Then se muestra el mensaje de error "<mensajeError>" y el usuario permanece en la pagina de inicio

    Examples:
      | placa | mensajeError                            |
      |       | Ingresa una placa válida de 6 dígitos. |
      | AB1   | La placa debe tener 6 dígitos.         |

@regresion @soat @negativo @cuponInvalido
  Scenario: Cotizar con un cupon de descuento invalido
    Given el usuario ingresa a la pagina de SOAT
    When el usuario ingresa la placa "ABC123" con el cupon "CUPONFALSO123"
    Then se muestra el mensaje de error "Cupón inválido. Verifique y vuelva a intentar." y el usuario permanece en la pagina de inicio

@regresion @soat @negativo @datosContratanteInvalidos
  Scenario Outline: Completar los datos del contratante con DNI o correo invalido
    Given el usuario cotiza un SOAT con una placa no registrada
    When el usuario completa los datos del vehiculo con marca "TOYOTA" y modelo "COROLLA"
    And el usuario intenta completar los datos del contratante con dni "<dni>" y correo "<correo>"
    Then se muestra el mensaje de error "<mensajeError>" y el usuario no avanza a planes

    Examples:
      | dni      | correo                  | mensajeError                                                           |
      | 123      | correoprueba@gmail.com  | El Nº de DNI debe ser válido. Verifique y vuelva a intentar.          |
      | 75275113 | correo-invalido         | El Correo electrónico debe ser válido. Verifique y vuelva a intentar. |

@regresion @soat @negativo @sinMarca
  Scenario: Continuar sin seleccionar la marca del vehiculo
    Given el usuario cotiza un SOAT con una placa no registrada
    When el usuario intenta continuar sin seleccionar la marca del vehiculo
    Then el boton continuar permanece deshabilitado y el usuario no avanza
