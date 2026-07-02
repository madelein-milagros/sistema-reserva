const sequelize = require('../config/db');
const Usuario = require('./Usuario');
const Servicio = require('./Servicio');
const Reserva = require('./Reserva');

// Un usuario (cliente) puede tener muchas reservas
Usuario.hasMany(Reserva, { foreignKey: 'usuarioId', as: 'reservas' });
Reserva.belongsTo(Usuario, { foreignKey: 'usuarioId', as: 'usuario' });

// Un usuario (operador) puede tener muchas reservas asignadas
Usuario.hasMany(Reserva, { foreignKey: 'operadorId', as: 'reservasAsignadas' });
Reserva.belongsTo(Usuario, { foreignKey: 'operadorId', as: 'operador' });

// Un servicio puede tener muchas reservas
Servicio.hasMany(Reserva, { foreignKey: 'servicioId', as: 'reservas' });
Reserva.belongsTo(Servicio, { foreignKey: 'servicioId', as: 'servicio' });

module.exports = { sequelize, Usuario, Servicio, Reserva };