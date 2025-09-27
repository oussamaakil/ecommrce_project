const express = require("express");
const {
  handleImageUpload,
  addProduct,
  fetchAllProduct,
  updateProduct,
  deleteProduct,
} = require("../../controllers/admin/prouduct-contoller");
const { upload } = require("../../helpers/cloudinary");
const router = express.Router();

router.post("/upload-image", upload.single("my_file"), handleImageUpload);
router.post("/add", addProduct);
router.get("/get", fetchAllProduct);
router.put("/edit/:id", updateProduct);
router.delete("/delete/:id", deleteProduct);

module.exports = router;
