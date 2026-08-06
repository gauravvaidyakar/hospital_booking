const express = require('express');
const router = express.Router();
const {
  getProfile,
  updateProfile,
  changePassword,
  updateLocation,
  deleteAccount,
} = require('../controllers/userController');
const { authenticate } = require('../middleware/auth');
const validate = require('../middleware/validate');
const { updateProfileValidator } = require('../validators/authValidator');

// All user routes require authentication
router.get('/profile', authenticate, getProfile);
router.put('/profile', authenticate, updateProfileValidator, validate, updateProfile);
router.put('/change-password', authenticate, changePassword);
router.put('/location', authenticate, updateLocation);
router.delete('/account', authenticate, deleteAccount);

module.exports = router;

