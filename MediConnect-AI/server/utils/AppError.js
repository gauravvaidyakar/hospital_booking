/**
 * Custom error class for API errors
 * Extends the built-in Error class with status code and operational flag
 */
class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error';
    this.isOperational = true; // Known errors that we can handle

    Error.captureStackTrace(this, this.constructor);
  }
}

module.exports = AppError;

