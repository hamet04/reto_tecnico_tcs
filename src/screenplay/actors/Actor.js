class Actor {

  constructor(page){
    this.page = page
  }

  async attemptsTo(...tasks){

    for(const task of tasks){

      await task.performAs(this)
    }
  }

  async asks(question){

    return await question.answeredBy(this)
  }
}

module.exports = Actor