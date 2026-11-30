import dotenv from "dotenv";
import { MongoClient } from "mongodb";
import { betterAuth } from "better-auth";
import { mongodbAdapter } from "@better-auth/mongo-adapter";

dotenv.config();

// ======== MONGODB CONNECTION ========
const client = new MongoClient(process.env.MONGODB_URI);
await client.connect();
const db = client.db("userManagementDB");

// ======== BETTER AUTH CONFIGURATION ========
export const auth = betterAuth({
  database: mongodbAdapter(db, {
    client,
  }),

  baseURL: process.env.BETTER_AUTH_URL,
  secret: process.env.BETTER_AUTH_SECRET,
  trustedOrigins: ["http://localhost:3000"],

  emailAndPassword: {
    enabled: true,
  },
});
