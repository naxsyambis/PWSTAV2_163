const express = require('express');
const router = express.Router();
const controller = require('../controllers/music.controller');
const auth = require('../middlewares/auth.middleware');
const role = require('../middlewares/role.middleware');

router.get('/', auth, role('CLIENT'), controller.getMusic);

module.exports = router;
