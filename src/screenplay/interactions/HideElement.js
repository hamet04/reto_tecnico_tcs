class HideElement {

  // El gateway de pago (Culqi) queda en estado "Cargando..." de forma
  // indefinida en entornos headless/test. Se oculta el overlay fijo para
  // poder leer y capturar el resumen de compra que queda detras de el.
  static matchingText(text){

    return {

      async performAs(actor){

        await actor.page.evaluate((txt) => {

          document.querySelectorAll('*').forEach((el) => {

            const isFixed =
              getComputedStyle(el).position === 'fixed'

            if (isFixed && el.textContent && el.textContent.includes(txt)) {

              el.style.display = 'none'
            }
          })
        }, text)
      }
    }
  }
}

module.exports = HideElement
