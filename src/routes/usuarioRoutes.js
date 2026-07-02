const express = require('express');
const router = express.Router();
const verificarToken = require('../middleware/auth');
const verificarRol = require('../middleware/roleCheck');
const {
  listarUsuarios,
  obtenerUsuario,
  crearUsuario,
  actualizarUsuario,
  eliminarUsuario,
} = require('../controllers/usuarioController');

// Todas las rutas de usuarios requieren estar logueado
router.use(verificarToken);

router.get('/', verificarRol('administrador'), listarUsuarios);
router.get('/:id', verificarRol('administrador'), obtenerUsuario);
router.post('/', verificarRol('administrador'), crearUsuario);
router.put('/:id', verificarRol('administrador'), actualizarUsuario);
router.delete('/:id', verificarRol('administrador'), eliminarUsuario);

module.exports = router;