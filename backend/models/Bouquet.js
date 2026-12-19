const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

module.exports = sequelize.define('Bouquet', {
  nom:         { type: DataTypes.STRING, allowNull: false },
  description: { type: DataTypes.TEXT },
  image:       { type: DataTypes.STRING },
  prix:        { type: DataTypes.FLOAT, defaultValue: 0 }
});