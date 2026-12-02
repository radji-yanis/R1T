export class ErrorHttp extends Error {
  constructor(status, message, errors = null) {
    super(message);
    this.status = status;
    if (errors) this.errors = errors;
  }
}
