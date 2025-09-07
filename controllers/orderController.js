import * as orderService from '../service/orderService.js';

export const getOrders = (req, res) => {
  const orders = orderService.getAllOrders();
  res.setHeader('X-Custom-Header', 'orderList');
  res.cookie('ordered', 'yes', {httpOnly: true});
  res.json(orders);
};

export const getOrderById = (req, res) => {
  const {id} = req.params;
  const order = orderService.findOrderById(id);

  if (!order) {
    return res.status(404).json({message: 'Заказ не найден'});
  }

  res.json(order);
};

export const addOrder = (req,res) => {
  const {product, data, status} = req.body;

  const success = orderService.createOrder(product, data, status);

  res.status(201).json({message: 'Заказ добавлен'});
};

export const updateOrder = (req, res) => {
  const {id} = req.params;
  const {product, data, status} = req.body;

  const success = orderService.updateOrder(id, {product, data, status});

  if (!success) {
    return res.status(404).json({message: 'Заказ не найден или не обновлён'});
  }

  res.json({message: 'Заказ обновлён'});
};

export const deleteOrder = (req, res) => {
  const {id} = req.params;

  const success = orderService.deleteOrder(id);

  if (!success) {
    return res.status(404).json({message: 'Заказ не найден'});
  }

  res.json({message: 'Заказ удалён'});
};