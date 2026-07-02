const { Servicio } = require('../models');

// Listar servicios activos (público, cualquier usuario logueado)
const listarServicios = async (req, res) => {
  try {
    const servicios = await Servicio.findAll({ where: { activo: true } });
    return res.status(200).json(servicios);
  } catch (error) {
    return res.status(500).json({ mensaje: 'Error al listar servicios.', error: error.message });
  }
};

// Obtener un servicio por id
const obtenerServicio = async (req, res) => {
  try {
    const servicio = await Servicio.findByPk(req.params.id);
    if (!servicio) return res.status(404).json({ mensaje: 'Servicio no encontrado.' });
    return res.status(200).json(servicio);
  } catch (error) {
    return res.status(500).json({ mensaje: 'Error al obtener servicio.', error: error.message });
  }
};

// Crear servicio (solo administrador)
const crearServicio = async (req, res) => {
  try {
    const { nombre, descripcion, duracionMinutos, precio } = req.body;

    if (!nombre) {
      return res.status(400).json({ mensaje: 'El nombre del servicio es obligatorio.' });
    }

    const nuevoServicio = await Servicio.create({
      nombre,
      descripcion,
      duracionMinutos,
      precio,
    });

    return res.status(201).json({ mensaje: 'Servicio creado.', servicio: nuevoServicio });
  } catch (error) {
    return res.status(500).json({ mensaje: 'Error al crear servicio.', error: error.message });
  }
};

// Actualizar servicio (solo administrador)
const actualizarServicio = async (req, res) => {
  try {
    const servicio = await Servicio.findByPk(req.params.id);
    if (!servicio) return res.status(404).json({ mensaje: 'Servicio no encontrado.' });

    const { nombre, descripcion, duracionMinutos, precio, activo } = req.body;
    if (nombre !== undefined) servicio.nombre = nombre;
    if (descripcion !== undefined) servicio.descripcion = descripcion;
    if (duracionMinutos !== undefined) servicio.duracionMinutos = duracionMinutos;
    if (precio !== undefined) servicio.precio = precio;
    if (activo !== undefined) servicio.activo = activo;

    await servicio.save();
    return res.status(200).json({ mensaje: 'Servicio actualizado.', servicio });
  } catch (error) {
    return res.status(500).json({ mensaje: 'Error al actualizar servicio.', error: error.message });
  }
};

// Eliminar servicio (solo administrador)
const eliminarServicio = async (req, res) => {
  try {
    const servicio = await Servicio.findByPk(req.params.id);
    if (!servicio) return res.status(404).json({ mensaje: 'Servicio no encontrado.' });

    await servicio.destroy();
    return res.status(200).json({ mensaje: 'Servicio eliminado.' });
  } catch (error) {
    return res.status(500).json({ mensaje: 'Error al eliminar servicio.', error: error.message });
  }
};

module.exports = {
  listarServicios,
  obtenerServicio,
  crearServicio,
  actualizarServicio,
  eliminarServicio,
};