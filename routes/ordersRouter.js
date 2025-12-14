import express from "express";
import {
  getAllOrders,
  getOrderById,
  createOrder,
  deleteOrder,
  getUserOrders
} from "../controllers/ordersController.js";

const ordersRouter = express.Router();

ordersRouter.get("/", getAllOrders);

// сначала конкретные
ordersRouter.get("/users/:id/orders", getUserOrders);

// потом базовые
ordersRouter.post("/", createOrder);

// ❗ ВСЕГДА В КОНЦЕ
ordersRouter.get("/:id", getOrderById);
ordersRouter.delete("/:id", deleteOrder);

export default ordersRouter;


