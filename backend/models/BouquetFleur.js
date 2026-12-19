const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

module.exports = sequelize.define('BouquetFleur', {
  quantite: { type: DataTypes.INTEGER, defaultValue: 1 }
});