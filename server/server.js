// create server
const express = require("express");
const app = express();
const PORT = process.env.PORT || 3001;
app.use(express.json());
require("dotenv").config();
const cookiePareser = require("cookie-parser");
const cors = require("cors");
const authRouter = require("./routes/auth/auth-rout");
const adminProductsRouter = require("./routes/admin/products-routes");
const shoppingPoductsRouter = require('./routes/shop/products-route')
const cartRouter = require('./routes/shop/cart-route')
app.use(cookiePareser());

app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "DELETE", "PUT"],
    allowedHeaders: [
      "Content-Type",
      "Authorization",
      "Cache-Control",
      "Expires",
      "Pragma",
    ],
    credentials: true,
  })
);

app.use("/api/auth", authRouter);
app.use("/api/admin/products", adminProductsRouter);
app.use('/api/shop/products', shoppingPoductsRouter )
app.use("/api/shop/cart",cartRouter)

// create database connection

const mongoose = require("mongoose");

mongoose
  .connect(process.env.DATABASE_URL)
  .then(() => console.log("Mongodb Connected"))
  .catch((error) => console.log(error));

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT} `);
});
