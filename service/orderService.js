import orders from '../data/order.js';

export const getAllOrders = () => orders;

export const findOrderById = (id) => {
  let index = id-1;
  if (index < 0 || index > orders.length - 1) {
    return false
  }
  return orders[index];
};

export const createOrder = (product, data, status) => {
  const newOrder = {
    product,
    data,
    status
  };

  orders.push(newOrder);
  return true
};

export const updateOrder = (id, updates) => {
  const order = findOrderById(id);
  if(!order) return false;
  if (updates.product) orders[id-1].product = updates.product;
  if (updates.data) orders[id-1].data = updates.data;
  if (updates.status) orders[id-1].status = updates.status;
  //orders[id-1] = updates;
  return true
};

export const deleteOrder = (id) => {
  let index = id-1;
  if (index < 0 || index > orders.length - 1) {
    return false
  }
  orders.splice(index, 1);
  return true;
};