const { Reserva, Usuario, Servicio } = require('../models');

// Incluir relaciones básicas en todas las consultas
const includeRelaciones = [
  { model: Usuario, as: 'usuario', attributes: ['id', 'nombre', 'email'] },
  { model: Usuario, as: 'operador', attributes: ['id', 'nombre', 'email'] },
  { model: Servicio, as: 'servicio', attributes: ['id', 'nombre', 'precio', 'duracionMinutos'] },
];

// Cliente: crear una reserva
const crearReserva = async (req, res) => {
  try {
    const { servicioId, fecha, hora, notas } = req.body;
    const usuarioId = req.usuario.id; // sacado del token JWT

    if (!servicioId || !fecha || !hora) {
      return res.status(400).json({ mensaje: 'servicioId, fecha y hora son obligatorios.' });
    }

    const servicio = await Servicio.findByPk(servicioId);
    if (!servicio || !servicio.activo) {
      return res.status(404).json({ mensaje: 'Servicio no disponible.' });
    }

    const nuevaReserva = await Reserva.create({
      usuarioId,
      servicioId,
      fecha,
      hora,
      notas,
      estado: 'pendiente',
    });

    return res.status(201).json({ mensaje: 'Reserva creada.', reserva: nuevaReserva });
  } catch (error) {
    return res.status(500).json({ mensaje: 'Error al crear reserva.', error: error.message });
  }
};

// Listar reservas: cliente ve las suyas, operador/admin ven todas
const listarReservas = async (req, res) => {
  try {
    const { id, rol } = req.usuario;
    const where = rol === 'cliente' ? { usuarioId: id } : {};

    const reservas = await Reserva.findAll({ where, include: includeRelaciones, order: [['fecha', 'DESC']] });
    return res.status(200).json(reservas);
  } catch (error) {
    return res.status(500).json({ mensaje: 'Error al listar reservas.', error: error.message });
  }
};

// Obtener historial del cliente autenticado
const historialCliente = async (req, res) => {
  try {
    const reservas = await Reserva.findAll({
      where: { usuarioId: req.usuario.id },
      include: includeRelaciones,
      order: [['fecha', 'DESC']],
    });
    return res.status(200).json(reservas);
  } catch (error) {
    return res.status(500).json({ mensaje: 'Error al obtener historial.', error: error.message });
  }
};

// Operador/Admin: actualizar estado y/o asignar operador
const actualizarReserva = async (req, res) => {
  try {
    const reserva = await Reserva.findByPk(req.params.id);
    if (!reserva) return res.status(404).json({ mensaje: 'Reserva no encontrada.' });

    const { estado, operadorId, fecha, hora, notas } = req.body;
    if (estado) reserva.estado = estado;
    if (operadorId) reserva.operadorId = operadorId;
    if (fecha) reserva.fecha = fecha;
    if (hora) reserva.hora = hora;
    if (notas !== undefined) reserva.notas = notas;

    await reserva.save();
    return res.status(200).json({ mensaje: 'Reserva actualizada.', reserva });
  } catch (error) {
    return res.status(500).json({ mensaje: 'Error al actualizar reserva.', error: error.message });
  }
};

// Cancelar reserva (cliente puede cancelar la suya, admin/operador cualquiera)
const cancelarReserva = async (req, res) => {
  try {
    const reserva = await Reserva.findByPk(req.params.id);
    if (!reserva) return res.status(404).json({ mensaje: 'Reserva no encontrada.' });

    if (req.usuario.rol === 'cliente' && reserva.usuarioId !== req.usuario.id) {
      return res.status(403).json({ mensaje: 'No puedes cancelar una reserva que no es tuya.' });
    }

    reserva.estado = 'cancelada';
    await reserva.save();
    return res.status(200).json({ mensaje: 'Reserva cancelada.', reserva });
  } catch (error) {
    return res.status(500).json({ mensaje: 'Error al cancelar reserva.', error: error.message });
  }
};

module.exports = {
  crearReserva,
  listarReservas,
  historialCliente,
  actualizarReserva,
  cancelarReserva,
};