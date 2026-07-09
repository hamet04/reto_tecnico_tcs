class Click {

  static on(locator){

    return {

      async performAs(actor){

        await actor.page.click(locator)
      }
    }
  }
}

module.exports = Click