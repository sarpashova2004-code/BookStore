import { db } from "../config/connectionDb.js";

// GET /orders
export const getAllOrders = async (req, res) => {
  try {
    const orders = await db.collection("orders").find().toArray();
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET /orders/:id
export const getOrderById = async (req, res) => {
  const { id } = req.params;

  if (!ObjectId.isValid(id)) {
    return res.status(400).json({ error: "Invalid order id" });
  }

  const order = await db.collection("orders").findOne({
    _id: new ObjectId(id),
  });

  if (!order) {
    return res.status(404).json({ message: "Order not found" });
  }

  res.json(order);
};

// POST /orders
export const createOrder = async (req, res) => {
  try {
    const result = await db.collection("orders").insertOne(req.body);
    res.status(201).json({
      _id: result.insertedId,
      ...req.body,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE /orders/:id
export const deleteOrder = async (req, res) => {
  const { id } = req.params;

  if (!ObjectId.isValid(id)) {
    return res.status(400).json({ error: "Invalid order id" });
  }

  const result = await db.collection("orders").deleteOne({
    _id: new ObjectId(id),
  });

  if (result.deletedCount === 0) {
    return res.status(404).json({ message: "Order not found" });
  }

  res.json({ message: "Order deleted" });
};

// GET /orders/users/:id/orders
export const getUserOrders = async (req, res) => {
  const orders = await db
    .collection("orders")
    .find({ userId: req.params.id })
    .toArray();

  res.json(orders);
};

