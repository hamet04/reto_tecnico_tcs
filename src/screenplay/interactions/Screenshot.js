const fs = require('fs')
const path = require('path')

class Screenshot {

  static of(locator,filePath){

    return {

      async performAs(actor){

        fs.mkdirSync(
          path.dirname(filePath),
          { recursive: true }
        )

        await actor.page
          .locator(locator)
          .screenshot({ path: filePath })
      }
    }
  }
}

module.exports = Screenshot
