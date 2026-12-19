const { Sequelize } = require('sequelize');
module.exports = new Sequelize({
  dialect: 'sqlite',
  storage: './data.sqlite',
  logging: false
});