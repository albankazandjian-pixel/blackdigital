export default class FormError extends Error {
  errors: { [key: string]: string } = {}

  constructor(message: string, errors: { [key: string]: string }) {
    super(message)
    this.name = 'FormError'
    this.errors = errors
  }
}
