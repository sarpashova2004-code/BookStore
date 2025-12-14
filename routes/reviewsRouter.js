import express from "express";
import {
   getAllReviews,
   getReviewsByBook,
  getReviewById,
  createReview,
  updateReview,
  deleteReview
} from "../controllers/reviewsController.js";

const router = express.Router();

router.get("/", getAllReviews);
router.post("/", createReview);
router.patch("/:id", updateReview);
router.delete("/:id", deleteReview);
router.get("/book/:bookId", getReviewsByBook);
router.get("/:id", getReviewById);


export default router;


