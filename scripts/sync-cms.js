const { MongoClient } = require('mongodb');
async function syncCms() {
  const uri = 'mongodb+srv://halahussien215299_db_user:GczYAOxCwdiEBB4R@cluster0.ufjzcs2.mongodb.net/flowtech?retryWrites=true&w=majority';
  const client = new MongoClient(uri);
  await client.connect();
  const db = client.db('flowtech');
  await db.collection('cms').updateOne(
    { _id: 'site_cms' },
    { $set: { 'home.emergencyHotline': '056 851 4702' } },
    { upsert: true }
  );
  console.log('MongoDB Atlas cms updated with new emergency hotline!');
  await client.close();
}
syncCms().catch(console.error);
