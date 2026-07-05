'use strict';

const { validationResult } = require('express-validator');
const { error } = require('../utils/apiResponse');

/**
 * @module middleware/validate
 * @description express-validator result handler middleware
 */

/**
 * Validate middleware - processes express-validator results
 * Use after validation chains in route definitions
 * @type {import('express').RequestHandler}
 * @example
 * router.post('/register', [
 *   body('email').isEmail().normalizeEmail(),
 *   body('password').isLength({ min: 8 }),
 *   validate,
 * ], authController.register);
 */
const validate = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    const formattedErrors = errors.array().map((err) => ({
      field: err.path || err.param,
      message: err.msg,
      value: err.value !== undefined ? err.value : undefined,
      location: err.location,
    }));

    return error(res, 'Validation failed. Please check your input.', 422, formattedErrors);
  }

  next();
};

module.exports = { validate };
