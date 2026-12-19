const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

module.exports = sequelize.define('Achat', {
  date:  { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
  total: { type: DataTypes.FLOAT, allowNull: false, defaultValue: 0 }
});