import express from "express";
import { getUserByPhone, createUser } from "../controllers/usersController.js";

const router = express.Router();

// GET поиск пользователя по телефону
router.get("/search", getUserByPhone);

// POST создать нового пользователя
router.post("/", createUser);

export default router;
