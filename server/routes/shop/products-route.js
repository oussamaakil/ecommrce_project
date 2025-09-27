const express = require("express");
const {
  fetchFilterdProduct,
  fetchProductDetails
} = require("../../controllers/shop/product-controller");
const router = express.Router();

router.get("/get", fetchFilterdProduct);
router.get("/get/:id", fetchProductDetails);


module.exports = router
