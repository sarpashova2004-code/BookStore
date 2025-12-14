import {db} from '../config/connectionDb.js';


// GET /admin/stats/summary
export const getSummary = async (req, res) => {
  try {
    const users = await db.collection('users').countDocuments();
    const books = await db.collection('books').countDocuments();
    const orders = await db.collection('orders').countDocuments();

    res.json({ users, books, orders });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: 'Server error' });
  }
};

// GET /admin/health
export const healthCheck = (req, res) => {
  res.json({ status: 'OK' });
};

// POST /admin/files/upload
export const uploadFile = (req, res) => {
  res.json({ message: 'Upload placeholder' });
};

// GET /admin/books/top
export const getTopBooks = async (req, res) => {
  try {
    const books = await db
      .collection('books')
      .find()
      .sort({ rating: -1 })
      .limit(5)
      .toArray();

    res.json(books);
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: 'Server error' });
  }
};

// POST /admin/users/role
export const updateUserRoleByPhone = async (req, res) => {
  try {
    const { phone, role } = req.body;

    if (!phone || !role) {
      return res.status(400).json({
        message: 'phone and role are required'
      });
    }

    const result = await db.collection('users').findOneAndUpdate(
      { phone },
      { $set: { role } },
      { returnDocument: 'after' }
    );

    if (!result || !result.value) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json(result.value);
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: 'Server error' });
  }
};