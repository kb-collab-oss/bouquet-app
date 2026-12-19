const bcrypt = require('bcryptjs');
const { sequelize, User, Fleur, Bouquet, BouquetFleur, Like } = require('./models');

async function run() {
  const users = [
    { login: 'alice', password: 'alice123', nomComplet: 'Alice Martin',  role: 'client'  },
    { login: 'bob',   password: 'bob123',   nomComplet: 'Bob Dupont',    role: 'client'  },
    { login: 'emma',  password: 'emma123',  nomComplet: 'Emma Employée', role: 'employe' }
  ];
  for (const u of users) {
    await User.findOrCreate({
      where: { login: u.login },
      defaults: { ...u, password: await bcrypt.hash(u.password, 10) }
    });
  }

  const fleurs = [
    { nom: 'Rose',   description: 'Rose rouge',   prixUnitaire: 2   },
    { nom: 'Tulipe', description: 'Tulipe jaune', prixUnitaire: 1.5 },
    { nom: 'Lys',    description: 'Lys blanc',    prixUnitaire: 3   }
  ];
  for (const f of fleurs) {
    await Fleur.findOrCreate({ where: { nom: f.nom }, defaults: f });
  }

  const bouquets = [
    { nom: 'Bouquet Romantique', description: 'Roses et tulipes', image: '/images/b1.jpg', prix: 25 },
    { nom: 'Bouquet Printanier', description: 'Lys et tulipes',   image: '/images/b2.jpg', prix: 30 }
  ];
  for (const b of bouquets) {
    await Bouquet.findOrCreate({ where: { nom: b.nom }, defaults: b });
  }

  const alice = await User.findOne({ where: { login: 'alice' } });
  const emma  = await User.findOne({ where: { login: 'emma'  } });
  const rose  = await Fleur.findOne({ where: { nom: 'Rose'   } });
  const tulipe= await Fleur.findOne({ where: { nom: 'Tulipe' } });
  const lys   = await Fleur.findOne({ where: { nom: 'Lys'    } });
  const b1    = await Bouquet.findOne({ where: { nom: 'Bouquet Romantique' } });
  const b2    = await Bouquet.findOne({ where: { nom: 'Bouquet Printanier' } });

  await BouquetFleur.findOrCreate({ where: { bouquetId: b1.id, fleurId: rose.id   }, defaults: { quantite: 10 } });
  await BouquetFleur.findOrCreate({ where: { bouquetId: b1.id, fleurId: tulipe.id }, defaults: { quantite: 5  } });
  await BouquetFleur.findOrCreate({ where: { bouquetId: b2.id, fleurId: lys.id    }, defaults: { quantite: 8  } });
  await BouquetFleur.findOrCreate({ where: { bouquetId: b2.id, fleurId: tulipe.id }, defaults: { quantite: 4  } });

  await Like.findOrCreate({ where: { userId: alice.id, bouquetId: b1.id } });
  await Like.findOrCreate({ where: { userId: emma.id,  bouquetId: b1.id } });

  console.log('Seed terminé');
}

if (require.main === module) {
  run().then(() => process.exit(0)).catch(e => { console.error(e); process.exit(1); });
}

module.exports = { run };