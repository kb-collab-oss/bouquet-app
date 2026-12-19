const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

module.exports = sequelize.define('AchatBouquet', {
  quantite: { type: DataTypes.INTEGER, defaultValue: 1 }
});