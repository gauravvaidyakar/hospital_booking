const { validationResult } = require('express-validator');
const AppError = require('../utils/AppError');

/**
 * Middleware to check validation results from express-validator
 * Returns all validation errors in a structured format
 */
const validate = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    const extractedErrors = errors.array().map((err) => ({
      field: err.path || err.param,
      message: err.msg,
    }));

    // Group errors by field for better readability
    const groupedErrors = extractedErrors.reduce((acc, curr) => {
      if (!acc[curr.field]) {
        acc[curr.field] = [];
      }
      acc[curr.field].push(curr.message);
      return acc;
    }, {});

    return next(
      new AppError(
        `Validation failed: ${JSON.stringify(groupedErrors)}`,
        400
      )
    );
  }

  next();
};

module.exports = validate;

