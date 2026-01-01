import { MongoClient } from "mongodb";

const MONGO_URL =
  "mongodb://admin:password123@localhost:27017/CipherVault?authSource=admin";
const Database = "Cipher_Vault";
const Collection = "users";

let mongoConn = null;
let mongocClient = null;

export async function initMongoDb() {
  try {
    mongocClient = new MongoClient(MONGO_URL);
    await mongocClient.connect();
    mongoConn = mongocClient.db(Database);

    const usersCollection = mongoConn.collection(Collection);

    await usersCollection.createIndex({ username: 1 }, { unique: true });

    console.log(
      "Database initialized and unique index created on 'username' field"
    );
  } catch (error) {
    console.error("Error initializing database:", error);
  }
}

export async function getMongoDbConnection() {
  if (!mongoConn) {
    if (!mongocClient) {
      mongocClient = new MongoClient(MONGO_URL);
      await mongocClient.connect();
    }
    mongoConn = mongocClient.db("Cipher_Vault");
  }
  return mongoConn;
}