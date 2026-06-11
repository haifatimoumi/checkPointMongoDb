const { MongoClient } = require("mongodb");

const client = new MongoClient("mongodb://127.0.0.1:27017");

async function run() {
  await client.connect();

  const db = client.db("contact");
  const col = db.collection("contactlist");
console.log("111111111111111")
  console.log(await col.find().toArray());

console.log("2222222222222")
  console.log(await col.find({ age: { $gt: 18 } }).toArray());
console.log("3333333333333333333333")
  console.log(await col.find({
    age: { $gt: 18 },
    firstName: { $regex: "ah", $options: "i" }
  }).toArray());
  console.log("444444444444444444444444")
   col.updateOne(
  { firstName: "Seif", lastName: "Kefi" },
  { $set: { firstName: "Anis" } }
)
  console.log(await col.find().toArray());
console.log("55555555555555555555")
console.log(await col.find({ age: { $lt: 5 } }).toArray());
await col.deleteMany({
  age: { $lt: 5 }
});
console.log("afterrrrrrrrr")
console.log(await col.find().toArray());

  await client.close();
}

run();

/*col.find().toArray()
  .then(result => {
    console.log(result);
  })
  .catch(err => {
    console.log(err);
  });*/