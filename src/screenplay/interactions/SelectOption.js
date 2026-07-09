class SelectOption {

  static labeled(text){

    return {

      async performAs(actor){

        const box =
          actor.page.locator(
            '.box-option-select:visible'
          )

        await box
          .getByText(text, { exact: true })
          .first()
          .click()
      }
    }
  }
}

module.exports = SelectOption
