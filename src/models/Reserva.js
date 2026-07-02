const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Reserva = sequelize.define('Reserva', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  fecha: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  hora: {
    type: DataTypes.TIME,
    allowNull: false,
  },
  estado: {
    type: DataTypes.ENUM('pendiente', 'confirmada', 'cancelada', 'atendida'),
    allowNull: false,
    defaultValue: 'pendiente',
  },
  notas: {
    type: DataTypes.STRING,
    allowNull: true,
  },
}, {
  tableName: 'reservas',
  timestamps: true,
});

module.exports = Reserva;