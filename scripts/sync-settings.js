const { MongoClient } = require('mongodb');
const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, '..', 'data', 'db.json');
const dbData = JSON.parse(fs.readFileSync(dbPath, 'utf-8'));

dbData.settings.phone = '056 851 4702';
dbData.settings.whatsapp = '+966568514702';
dbData.settings.logoUrl = '/images/logo.png';
if (!dbData.settings.images) dbData.settings.images = {};
dbData.settings.images.logoImage = '/images/logo.png';
if (!dbData.settings.socialLinks) dbData.settings.socialLinks = {};
dbData.settings.socialLinks.whatsapp = 'https://wa.me/966568514702';

fs.writeFileSync(dbPath, JSON.stringify(dbData, null, 2), 'utf-8');
console.log('db.json settings updated!');

async function syncAtlas() {
  const uri = 'mongodb+srv://halahussien215299_db_user:GczYAOxCwdiEBB4R@cluster0.ufjzcs2.mongodb.net/flowtech?retryWrites=true&w=majority';
  const client = new MongoClient(uri);
  try {
    await client.connect();
    const db = client.db('flowtech');
    await db.collection('settings').updateOne(
      { _id: 'site_settings' },
      {
        $set: {
          phone: '056 851 4702',
          whatsapp: '+966568514702',
          logoUrl: '/images/logo.png',
          'images.logoImage': '/images/logo.png',
          'socialLinks.whatsapp': 'https://wa.me/966568514702'
        }
      },
      { upsert: true }
    );
    console.log('MongoDB Atlas settings collection updated successfully!');
  } finally {
    await client.close();
  }
}
syncAtlas().catch(console.error);
