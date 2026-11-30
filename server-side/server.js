import { toNodeHandler } from "better-auth/node";
import { auth } from "./auth.js";
import dotenv from "dotenv";
import { MongoClient, ObjectId } from "mongodb";
import cors from "cors";
import express from "express";

dotenv.config();

const app = express();
const PORT = 5000;

const client = new MongoClient(process.env.MONGODB_URI);

// ======== CORS MIDDLEWARE ========
app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  }),
);

// ======== BETTER AUTH ========
app.all("/api/auth/*splat", toNodeHandler(auth));

// ======== JSON MIDDLEWARE ========
app.use(express.json());

// ======== DASHBOARD USERS API ========
app.get("/dashboard-users", async (req, res) => {
  try {
    const db = client.db("userManagementDB");

    const usersCollection = db.collection("users");
    const authUsersCollection = db.collection("user");

    const [oldUsers, authUsers] = await Promise.all([
      usersCollection
        .find(
          {},
          {
            projection: {
              name: 1,
              email: 1,
              createdAt: 1,
            },
          },
        )
        .toArray(),

      authUsersCollection
        .find(
          {},
          {
            projection: {
              id: 1,
              name: 1,
              email: 1,
              createdAt: 1,
            },
          },
        )
        .toArray(),
    ]);

    const formattedOldUsers = oldUsers.map((user) => ({
      id: user._id.toString(),
      name: user.name || "Unnamed User",
      email: user.email || "",
      source: "legacy",
      createdAt: user.createdAt || null,
    }));

    const formattedAuthUsers = authUsers.map((user) => ({
      id: user.id || user._id?.toString(),
      name: user.name || "Unnamed User",
      email: user.email || "",
      source: "auth",
      createdAt: user.createdAt || null,
    }));

    const allUsers = [...formattedOldUsers, ...formattedAuthUsers];

    res.send(allUsers);
  } catch (error) {
    console.error("Dashboard Users Error:", error);

    res.status(500).send({
      message: "Failed to fetch dashboard users",
    });
  }
});

// ======== GET ALL CRUD USERS API ========
app.get("/users", async (req, res) => {
  const db = client.db("userManagementDB");
  const usersCollection = db.collection("users");

  const users = await usersCollection.find().toArray();

  res.send(users);
});

// ======== GET SINGLE USER API ========
app.get("/users/:id", async (req, res) => {
  const db = client.db("userManagementDB");
  const usersCollection = db.collection("users");
  const id = req.params.id;

  if (!ObjectId.isValid(id)) {
    return res.status(400).send({
      message: "Invalid User ID",
    });
  }

  const user = await usersCollection.findOne({
    _id: new ObjectId(id),
  });

  if (!user) {
    return res.status(404).send({
      message: "User Not Found",
    });
  }

  res.send(user);
});

// ======== POST USER API ========
app.post("/users", async (req, res) => {
  const db = client.db("userManagementDB");
  const usersCollection = db.collection("users");
  const newUser = req.body;

  const result = await usersCollection.insertOne(newUser);

  res.send(result);
});

// ======== PATCH USER API ========
app.patch("/users/:id", async (req, res) => {
  const db = client.db("userManagementDB");
  const usersCollection = db.collection("users");
  const id = req.params.id;

  if (!ObjectId.isValid(id)) {
    return res.status(400).send({
      message: "Invalid User ID",
    });
  }

  const updatedUser = req.body;

  const result = await usersCollection.updateOne(
    { _id: new ObjectId(id) },
    { $set: updatedUser },
  );

  if (result.matchedCount === 0) {
    return res.status(404).send({
      message: "User Not Found",
    });
  }

  res.send({
    message: "User Updated Successfully",
  });
});

// ======== DELETE USER API ========
app.delete("/users/:id", async (req, res) => {
  const db = client.db("userManagementDB");
  const usersCollection = db.collection("users");
  const id = req.params.id;

  if (!ObjectId.isValid(id)) {
    return res.status(400).send({
      message: "Invalid User ID",
    });
  }

  const result = await usersCollection.deleteOne({
    _id: new ObjectId(id),
  });

  if (result.deletedCount === 0) {
    return res.status(404).send({
      message: "User Not Found",
    });
  }

  res.send({
    message: "User Deleted Successfully",
  });
});

// ======== DATABASE CONNECTION ========
async function connectDB() {
  try {
    await client.connect();

    const db = client.db("userManagementDB");
    const usersCollection = db.collection("users");

    const existingUser = await usersCollection.findOne({
      email: "rahim@gmail.com",
    });

    if (!existingUser) {
      const result = await usersCollection.insertOne({
        name: "Rahim",
        email: "rahim@gmail.com",
      });

      console.log("User Inserted:", result.insertedId);
    } else {
      console.log("User Already Exists!");
    }

    console.log("MongoDB Connected Successfully!");

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.log("MongoDB Connection Failed!", error);
  }
}

connectDB();
