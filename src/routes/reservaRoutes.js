const express = require('express');
const router = express.Router();
const verificarToken = require('../middleware/auth');
const verificarRol = require('../middleware/roleCheck');
const {
  crearReserva,
  listarReservas,
  historialCliente,
  actualizarReserva,
  cancelarReserva,
} = require('../controllers/reservaController');

router.use(verificarToken);

// Cliente crea su reserva
router.post('/', verificarRol('cliente'), crearReserva);

// Cliente ve su historial
router.get('/historial', verificarRol('cliente'), historialCliente);

// Operador/Admin ven todas; cliente ve las suyas (filtro dentro del controller)
router.get('/', listarReservas);

// Operador/Admin actualizan estado
router.put('/:id', verificarRol('operador', 'administrador'), actualizarReserva);

// Cliente cancela la suya, operador/admin cancelan cualquiera
router.put('/:id/cancelar', cancelarReserva);

module.exports = router;