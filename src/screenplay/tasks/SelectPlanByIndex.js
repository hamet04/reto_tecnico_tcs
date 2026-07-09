const SoatTargets =
  require('../targets/SoatTargets')

class SelectPlanByIndex {

  constructor(index){

    this.index = index
  }

  async performAs(actor){

    await actor.page
      .locator(SoatTargets.PLAN_SELECT_BUTTON)
      .nth(this.index)
      .click()
  }
}

module.exports = SelectPlanByIndex
