const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

module.exports = sequelize.define('Fleur', {
  nom:          { type: DataTypes.STRING, allowNull: false },
  description:  { type: DataTypes.TEXT },
  prixUnitaire: { type: DataTypes.FLOAT, allowNull: false, defaultValue: 0 }
});