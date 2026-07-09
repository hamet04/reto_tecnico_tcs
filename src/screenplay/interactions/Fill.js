class Fill {

  static field(locator,value){

    return {

      async performAs(actor){

        await actor.page.fill(
          locator,
          value
        )
      }
    }
  }
}

module.exports = Fill