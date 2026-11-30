import dotenv from "dotenv";
import { MongoClient, ObjectId } from "mongodb";
import cors from "cors";
import express from "express";
const app = express();
const PORT = 5000;

dotenv.config();
const client = new MongoClient(process.env.MONGODB_URI);

// ========Middleware========
app.use(express.json());
app.use(cors());
app.use(express.json());

// ========GET API========
app.get("/users", async (req, res) => {
  const db = client.db("userManagementDB");
  const usersCollection = db.collection("users");
  const users = await usersCollection.find().toArray();
  res.send(users);
});

// ======== GET SINGLE USER ========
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

// ========POST API========
app.post("/users", async (req, res) => {
  const db = client.db("userManagementDB");
  const usersCollection = db.collection("users");
  const newUser = req.body;
  const result = await usersCollection.insertOne(newUser);
  res.send(result);
});

// ========PATCH API========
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

// ========DELETE API========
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

// ======= LISTEN/SERVER START FROM HERE =========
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
