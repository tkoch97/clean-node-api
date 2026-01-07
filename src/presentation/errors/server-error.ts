export class ServerError extends Error {
  constructor () {
    super('Internal server error. Try again later.')
    this.name = 'ServerError'
  }
}
