import { db } from "../config/connectionDb.js";

// GET /users/search?phone=...
export const getUserByPhone = async (req, res) => {
  const { phone } = req.query;
  if (!phone) return res.status(400).json({ error: "Phone is required" });

  try {
    const user = await db.collection("users").findOne({ phone });
    if (!user) return res.status(404).json({ error: "User not found" });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// POST /users
export const createUser = async (req, res) => {
  const { name, phone, email } = req.body;
  if (!name || !phone || !email) {
    return res.status(400).json({ error: "Missing fields" });
  }

  try {
    const result = await db.collection("users").insertOne({ name, phone, email });
    res.status(201).json({ _id: result.insertedId, name, phone, email });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
