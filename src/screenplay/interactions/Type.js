class Type {

  static into(locator,text){

    return {

      async performAs(actor){

        await actor.page.click(locator)

        await actor.page.keyboard.type(
          text,
          { delay: 50 }
        )
      }
    }
  }
}

module.exports = Type
