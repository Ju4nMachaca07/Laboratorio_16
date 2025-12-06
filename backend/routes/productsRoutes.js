const express = require('express');
const router = express.Router();
const productsController = require('../controllers/productsController');

router.get('/', productsController.getAll);
router.get('/:codProducto', productsController.getOne);
router.post('/', productsController.create);
router.put('/:codProducto', productsController.update);
router.delete('/:codProducto', productsController.remove);

module.exports = router;