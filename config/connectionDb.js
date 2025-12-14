import { MongoClient } from "mongodb";

const uri = process.env.CONNECTION_STRING;

if (!uri) {
  throw new Error("CONNECTION_STRING не задан в .env");
}

const client = new MongoClient(uri);

export let db;

export const connectDB = async () => {
  await client.connect();
  db = client.db("booking");
  console.log("MongoDB подключен");
};

