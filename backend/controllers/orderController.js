const order = require("../models/order-model");
const Book = require("../models/book-model");
const createOrder = async (req, res) => {
  try {
    const { items } = req.body;
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: "cart is empty" });
    }
    let total = 0;
    const verifiedItems = [];
    for (const item of items) {
      const book = await Book.findById(item.bookId);
      if (!book || !Number.isInteger(item.quantity) || item.quantity <= 0) {
        return res.status(400).json({ message: "invalid cart" });
      }
      total += book.price * item.quantity;
      verifiedItems.push({
        bookId: book._id,
        title: book.title,
        price: book.price,
        quantity: item.quantity,
        image: book.image,
      });
    }
    const newOrder = await order.create({
      items: verifiedItems,
      totalAmount: total,
      userId: req.user.id,
    });
    res.status(200).json(newOrder);
  } catch (e) {
    res.status(400).json({
      message: e.message,
    });
  }
};

const getAllOrders = async (req, res) => {
  try {
    const orders = await order.find();
    res.json(orders);
  } catch (e) {
    res.status(500).json({
      message: e.message,
    });
  }
};

const getMyOrders = async (req, res) => {
  try {
    const myOrders = await order.find({ userId: req.user.id });
    res.json(myOrders);
  } catch (e) {
    res.status(500).json({
      message: e.message,
    });
  }
};
module.exports = { createOrder, getAllOrders, getMyOrders };
