const Cart = require("../models/Cart.model");
const Product = require("../models/Product.model");

// Add item to cart
exports.addToCart = async (req, res) => {
  try {
    const { productId, quantity } = req.body;
    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: "Product not found" });

    let cart = await Cart.findOne();
    if (!cart) cart = new Cart({ items: [], totalPrice: 0 });

    // Check if item exists
    const index = cart.items.findIndex((item) =>
      item.productId.equals(productId)
    );
    if (index > -1) {
      cart.items[index].quantity += quantity;
    } else {
      cart.items.push({ productId, quantity });
    }

    cart.totalPrice = await calculateTotal(cart.items);
    await cart.save();
    res.status(200).json({ message: "Added to cart", cart });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// View cart
exports.viewCart = async (req, res) => {
  try {
    const cart = await Cart.findOne().populate("items.productId");
    if (!cart) return res.status(200).json({ items: [], totalPrice: 0 });
    res.status(200).json(cart);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Update cart item quantity
exports.updateCartItem = async (req, res) => {
  try {
    const { productId } = req.params;
    const { quantity } = req.body;

    let cart = await Cart.findOne();
    if (!cart) return res.status(404).json({ message: "Cart not found" });

    const index = cart.items.findIndex((item) =>
      item.productId.equals(productId)
    );
    if (index === -1)
      return res.status(404).json({ message: "Item not in cart" });

    cart.items[index].quantity = quantity;
    cart.totalPrice = await calculateTotal(cart.items);
    await cart.save();

    res.status(200).json({ message: "Cart updated", cart });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Remove item from cart
exports.removeCartItem = async (req, res) => {
  try {
    const { productId } = req.params;
    let cart = await Cart.findOne();
    if (!cart) return res.status(404).json({ message: "Cart not found" });

    cart.items = cart.items.filter((item) => !item.productId.equals(productId));
    cart.totalPrice = await calculateTotal(cart.items);
    await cart.save();

    res.status(200).json({ message: "Item removed", cart });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// to clear cart
exports.clearCart = async (req, res) => {
  try {
    let cart = await Cart.findOne();
    if (!cart) return res.status(404).json({ message: "Cart not found" });

    cart.items = [];
    cart.totalPrice = 0;
    await cart.save();

    res.status(200).json({ message: "Cart cleared", cart });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// function to calculate total price
async function calculateTotal(items) {
  let total = 0;
  for (let item of items) {
    const product = await Product.findById(item.productId);
    if (product) total += product.price * item.quantity;
  }
  return total;
}
