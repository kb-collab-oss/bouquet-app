const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

module.exports = sequelize.define('BouquetDraft', {
  userId:  { type: DataTypes.INTEGER, allowNull: false, unique: true },
  payload: { type: DataTypes.TEXT, allowNull: false }
});