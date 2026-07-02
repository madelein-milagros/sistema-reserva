const bcrypt = require('bcryptjs');
const { Usuario } = require('../models');

// Listar todos los usuarios (solo administrador)
const listarUsuarios = async (req, res) => {
  try {
    const usuarios = await Usuario.findAll({ attributes: { exclude: ['password'] } });
    return res.status(200).json(usuarios);
  } catch (error) {
    return res.status(500).json({ mensaje: 'Error al listar usuarios.', error: error.message });
  }
};

// Obtener un usuario por id
const obtenerUsuario = async (req, res) => {
  try {
    const usuario = await Usuario.findByPk(req.params.id, {
      attributes: { exclude: ['password'] },
    });
    if (!usuario) return res.status(404).json({ mensaje: 'Usuario no encontrado.' });
    return res.status(200).json(usuario);
  } catch (error) {
    return res.status(500).json({ mensaje: 'Error al obtener usuario.', error: error.message });
  }
};

// Crear usuario con rol específico (solo administrador, ej: crear operadores)
const crearUsuario = async (req, res) => {
  try {
    const { nombre, email, password, rol } = req.body;

    if (!nombre || !email || !password || !rol) {
      return res.status(400).json({ mensaje: 'Todos los campos son obligatorios.' });
    }

    const existente = await Usuario.findOne({ where: { email } });
    if (existente) {
      return res.status(409).json({ mensaje: 'Ya existe un usuario con ese email.' });
    }

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    const nuevoUsuario = await Usuario.create({ nombre, email, password: passwordHash, rol });

    return res.status(201).json({
      mensaje: 'Usuario creado exitosamente.',
      usuario: {
        id: nuevoUsuario.id,
        nombre: nuevoUsuario.nombre,
        email: nuevoUsuario.email,
        rol: nuevoUsuario.rol,
      },
    });
  } catch (error) {
    return res.status(500).json({ mensaje: 'Error al crear usuario.', error: error.message });
  }
};

// Actualizar usuario (nombre, rol, etc.)
const actualizarUsuario = async (req, res) => {
  try {
    const usuario = await Usuario.findByPk(req.params.id);
    if (!usuario) return res.status(404).json({ mensaje: 'Usuario no encontrado.' });

    const { nombre, rol } = req.body;
    if (nombre) usuario.nombre = nombre;
    if (rol) usuario.rol = rol;

    await usuario.save();
    return res.status(200).json({ mensaje: 'Usuario actualizado.', usuario });
  } catch (error) {
    return res.status(500).json({ mensaje: 'Error al actualizar usuario.', error: error.message });
  }
};

// Eliminar usuario
const eliminarUsuario = async (req, res) => {
  try {
    const usuario = await Usuario.findByPk(req.params.id);
    if (!usuario) return res.status(404).json({ mensaje: 'Usuario no encontrado.' });

    await usuario.destroy();
    return res.status(200).json({ mensaje: 'Usuario eliminado.' });
  } catch (error) {
    return res.status(500).json({ mensaje: 'Error al eliminar usuario.', error: error.message });
  }
};

module.exports = {
  listarUsuarios,
  obtenerUsuario,
  crearUsuario,
  actualizarUsuario,
  eliminarUsuario,
};