import express from 'express';
import {
  getOrders,
  getOrderById,
  addOrder,
  updateOrder,
  deleteOrder,
} from '../controllers/orderController.js';

import {body, validationResult} from 'express-validator';

const router = express.Router();

router.get('/', getOrders);
router.get('/:id', getOrderById);

router.post(
  '/add',
  body('product').notEmpty().withMessage('Продукты обязательны'),
  body('data').optional().isDate().withMessage('Невалидная дата'),
  validateRequest,
  addOrder,
);

router.put(
  '/:id',
  body('product').optional().notEmpty().withMessage('Корзина не может быть пустой'),
  body('data').optional().isDate().withMessage('Невалидная дата'),
  validateRequest,
  updateOrder,
);

router.delete('/:id', deleteOrder);

function validateRequest(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({errors: errors.array()});
  }
  next();
}

export default router;