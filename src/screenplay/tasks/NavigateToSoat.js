const environment =
  require('../../config/environment')

class NavigateToSoat {

  static page(){

    return {

      async performAs(actor){

        await actor.page.goto(
          environment.baseUrl
        )
      }
    }
  }
}

module.exports = NavigateToSoat
