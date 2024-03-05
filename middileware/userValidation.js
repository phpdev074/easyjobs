import { check, validationResult } from 'express-validator';

const validateLogin = [
  check('mobileNumber')
    .exists()
    .withMessage('Mobile number is required')

    .withMessage('Invalid mobile number format'),
  check('deviceId')
    .exists()
    .withMessage('Device ID is required')
    .trim(),
  check('deviceToken')
    .exists()
    .withMessage('Device token is required')
    .trim()
];
const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }