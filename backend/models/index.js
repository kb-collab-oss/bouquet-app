const sequelize    = require('../config/database');
const User         = require('./User');
const Fleur        = require('./Fleur');
const Bouquet      = require('./Bouquet');
const BouquetFleur = require('./BouquetFleur');
const Like         = require('./Like');
const Achat        = require('./Achat');
const AchatBouquet = require('./AchatBouquet');
const BouquetDraft = require('./BouquetDraft');

// User <-> Bouquet (likes many-to-many)
User.belongsToMany(Bouquet, { through: Like, as: 'bouquetsLikes',     foreignKey: 'userId',    otherKey: 'bouquetId' });
Bouquet.belongsToMany(User, { through: Like, as: 'utilisateursLikes', foreignKey: 'bouquetId', otherKey: 'userId' });

// Like -> User / Bouquet (belongsTo associations, used by include: [{ model: User, as: 'user' }])
Like.belongsTo(User,    { foreignKey: 'userId',    as: 'user' });
Like.belongsTo(Bouquet, { foreignKey: 'bouquetId', as: 'bouquet' });

// Bouquet <-> Fleur with quantite
Bouquet.belongsToMany(Fleur, { through: BouquetFleur, as: 'fleurs',   foreignKey: 'bouquetId', otherKey: 'fleurId' });
Fleur.belongsToMany(Bouquet, { through: BouquetFleur, as: 'bouquets', foreignKey: 'fleurId',   otherKey: 'bouquetId' });

// User -> Achats
User.hasMany(Achat,   { foreignKey: 'userId' });
Achat.belongsTo(User, { foreignKey: 'userId' });

// Achat <-> Bouquet
Achat.belongsToMany(Bouquet, { through: AchatBouquet, as: 'bouquets', foreignKey: 'achatId',   otherKey: 'bouquetId' });
Bouquet.belongsToMany(Achat, { through: AchatBouquet, as: 'achats',   foreignKey: 'bouquetId', otherKey: 'achatId' });

// User <-> Draft (1:1) — bouquet en cours de confection (Série 3 Exo 1 Q9/Q10)
User.hasOne(BouquetDraft,    { foreignKey: 'userId', onDelete: 'CASCADE' });
BouquetDraft.belongsTo(User, { foreignKey: 'userId' });

module.exports = {
  sequelize,
  User,
  Fleur,
  Bouquet,
  BouquetFleur,
  Like,
  Achat,
  AchatBouquet,
  BouquetDraft
};