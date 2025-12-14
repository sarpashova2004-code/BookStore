import express from 'express';
import {
  getSummary,
  healthCheck,
  uploadFile,
  getTopBooks,
  updateUserRoleByPhone
} from '../controllers/adminController.js';

const router = express.Router();

router.get('/stats/summary', getSummary);
router.get('/health', healthCheck);
router.post('/files/upload', uploadFile);
router.get('/books/top', getTopBooks);

// ✅ ПОИСК ПО НОМЕРУ
router.post('/users/role', updateUserRoleByPhone);

export default router;




