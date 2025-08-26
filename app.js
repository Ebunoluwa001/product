const express = require("express");
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const productRoutes = require("./routes/product.routes");
const cartRoutes = require("./routes/cart.routes");
dotenv.config()

const app = express();
app.use(express.json());

app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);

mongoose
  .connect(process.env.MONGO_URL
    // {
    // useNewUrlParser: true,
    // useUnifiedTopology: true,
    // }
  )
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error(err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT}`)
);



// const express = require("express");
// const dotenv = require("dotenv");
// const productRoutes = require("./routes/product.routes");
// const cartRoutes = require("./routes/cart.routes");

// dotenv.config();

// const app = express();
// app.use(express.json());

// // Mount routes
// app.use("/api/products", productRoutes);
// app.use("/api/carts", cartRoutes);

// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
