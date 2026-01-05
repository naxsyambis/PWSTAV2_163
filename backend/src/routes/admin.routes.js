const express = require('express');
const router = express.Router();
const controller = require('../controllers/admin.controller');
const auth = require('../middlewares/auth.middleware');
const role = require('../middlewares/role.middleware');

router.get('/users', auth, role('ADMIN'), controller.getUsers);
router.delete('/users/:id', auth, role('ADMIN'), controller.deleteUser);

module.exports = router;
