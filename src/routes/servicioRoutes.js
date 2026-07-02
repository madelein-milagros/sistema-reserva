const express = require('express');
const router = express.Router();
const verificarToken = require('../middleware/auth');
const verificarRol = require('../middleware/roleCheck');
const {
  listarServicios,
  obtenerServicio,
  crearServicio,
  actualizarServicio,
  eliminarServicio,
} = require('../controllers/servicioController');

router.use(verificarToken);

// Cualquier usuario logueado puede ver servicios
router.get('/', listarServicios);
router.get('/:id', obtenerServicio);

// Solo administrador puede gestionar servicios
router.post('/', verificarRol('administrador'), crearServicio);
router.put('/:id', verificarRol('administrador'), actualizarServicio);
router.delete('/:id', verificarRol('administrador'), eliminarServicio);

module.exports = router;