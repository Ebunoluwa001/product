const express = require("express");
const router = express.Router();
const cartController = require("../controllers/cart.controller");

router.post("/", cartController.addToCart);
router.get("/", cartController.viewCart);
router.put("/:productId", cartController.updateCartItem);
router.delete("/:productId", cartController.removeCartItem);
router.delete("/", cartController.clearCart);

module.exports = router;



// const express = require("express");
// const router = express.Router();
// const Cart = require("../models/Cart.model");

// // GET all carts
// router.get("/", async (req, res) => {
//   const carts = await Cart.find();
//   res.json(carts);
// });

// // GET cart by ID
// router.get("/:id", async (req, res) => {
//   try {
//     const cart = await Cart.findById(req.params.id);
//     if (!cart) {
//       return res.status(404).json({ message: "Cart not found" });
//     }
//     res.json(cart);
//   } catch (err) {
//     res.status(400).json({ message: "Invalid cart ID" });
//   }
// });

// module.exports = router;

