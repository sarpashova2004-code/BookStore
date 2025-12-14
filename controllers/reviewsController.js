import { ObjectId } from "mongodb";
import { db } from "../config/connectionDb.js";

// GET /reviews
export const getAllReviews = async (req, res) => {
  try {
    const reviews = await db.collection("reviews").find().toArray();
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET /reviews/:id
export const getReviewById = async (req, res) => {
  const { id } = req.params;

  if (!ObjectId.isValid(id)) {
    return res.status(400).json({ error: "Invalid review id" });
  }

  try {
    const review = await db.collection("reviews").findOne({
      _id: new ObjectId(id),
    });

    if (!review) {
      return res.status(404).json({ message: "Review not found" });
    }

    res.json(review);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// POST /reviews
export const createReview = async (req, res) => {
  try {
    const { user_id, book_id, comment, rank } = req.body;

    if (!user_id || !book_id || !comment || !rank) {
      return res.status(400).json({ message: "Missing fields" });
    }

    const newReview = {
      user_id,
      book_id,
      comment,
      rank,
      createdAt: new Date(),
    };

    const result = await db.collection("reviews").insertOne(newReview);

    res.status(201).json({
      _id: result.insertedId,
      ...newReview,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// PATCH /reviews/:id
export const updateReview = async (req, res) => {
  const { id } = req.params;

  if (!ObjectId.isValid(id)) {
    return res.status(400).json({ error: "Invalid review id" });
  }

  try {
    const result = await db.collection("reviews").findOneAndUpdate(
      { _id: new ObjectId(id) },
      { $set: req.body },
      { returnDocument: "after" }
    );

    if (!result.value) {
      return res.status(404).json({ message: "Review not found" });
    }

    res.json(result.value);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE /reviews/:id
export const deleteReview = async (req, res) => {
  const { id } = req.params;

  if (!ObjectId.isValid(id)) {
    return res.status(400).json({ error: "Invalid review id" });
  }

  try {
    const result = await db.collection("reviews").deleteOne({
      _id: new ObjectId(id),
    });

    if (result.deletedCount === 0) {
      return res.status(404).json({ message: "Review not found" });
    }

    res.json({ message: "Review deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getReviewsByBook = async (req, res) => {
  const { bookId } = req.params;

  const reviews = await db
    .collection("reviews")
    .find({ book_id: Number(bookId) })
    .toArray();

  res.json(reviews);
};

