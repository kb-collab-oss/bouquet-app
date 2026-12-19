const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

module.exports = sequelize.define('User', {
  login:      { type: DataTypes.STRING, unique: true, allowNull: false },
  password:   { type: DataTypes.STRING, allowNull: false },
  nomComplet: { type: DataTypes.STRING, allowNull: false },
  role:       { type: DataTypes.STRING, defaultValue: 'client' }
});