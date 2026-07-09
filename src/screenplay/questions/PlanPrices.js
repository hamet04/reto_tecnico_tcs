const SoatTargets =
  require('../targets/SoatTargets')

class PlanPrices {

  async answeredBy(actor){

    return await actor.page.evaluate((selector) => {

      return Array.from(
        document.querySelectorAll(selector)
      ).map((button) => {

        let card = button

        for (let i = 0; i < 8 && card; i++){

          if (/SOAT (B.?SICO|VIAL|PLUS)/i.test(card.innerText || '')){

            break
          }

          card = card.parentElement
        }

        const text = card ? card.innerText : ''

        const name =
          (text.match(/SOAT (B.?SICO|VIAL|PLUS)/i) || [])[0]

        const price =
          Number((text.match(/S\/\s*\n?\s*(\d+)/) || [])[1])

        return { name, price }
      })
    }, SoatTargets.PLAN_SELECT_BUTTON)
  }
}

module.exports = PlanPrices
