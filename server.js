const path = require("path");
const express = require("express");
const { MongoClient } = require("mongodb");

const app = express();
const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017";
const DB_NAME = process.env.MONGODB_DB || "landingPage";
const COLLECTION_NAME = process.env.MONGODB_COLLECTION || "contacts";

let contactsCollection;

async function connectDb() {
  const client = new MongoClient(MONGODB_URI);
  await client.connect();
  const db = client.db(DB_NAME);
  contactsCollection = db.collection(COLLECTION_NAME);
  console.log(`Connected to MongoDB at ${MONGODB_URI}`);
}

app.use(express.json());
app.use(express.static(path.join(__dirname)));

app.post("/api/contact", async (req, res) => {
  try {
    const { name, email, project } = req.body;
    if (!name || !email || !project) {
      return res.status(400).json({ message: "Name, email, and project details are required." });
    }

    const contactRequest = {
      name,
      email,
      project,
      createdAt: new Date(),
    };

    const result = await contactsCollection.insertOne(contactRequest);
    res.status(201).json({ message: "Form submitted successfully.", id: result.insertedId });
  } catch (error) {
    console.error("Error saving contact request:", error);
    res.status(500).json({ message: "Unable to save your request at this time." });
  }
});

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});

connectDb().catch((error) => {
  console.error("MongoDB connection failed:", error);
  process.exit(1);
});
