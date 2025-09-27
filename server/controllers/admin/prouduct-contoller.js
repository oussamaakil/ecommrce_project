const { imageUploadUtil } = require("../../helpers/cloudinary");
const ProductModel = require("../../models/Product");
const handleImageUpload = async (req, res) => {
  try {
    const b64 = Buffer.from(req.file.buffer).toString("base64");
    const url = `data:${req.file.mimetype};base64,${b64}`;
    const result = await imageUploadUtil(url);
    res.json({
      success: true,
      message: "image uploaded ",
      url: result.secure_url,
    });
  } catch (error) {
    console.log(error);
    res.json({
      success: false,
      message: "error",
    });
  }
};

//add product
const addProduct = async (req, res) => {
  try {
    const { image, title, description, category, brand, price, stock } =
      req.body;
    const newCreatedProduct = new ProductModel({
      image,
      title,
      description,
      category,
      brand,
      price,
      stock,
    });

    await newCreatedProduct.save();
    res.status(201).json({
      success: true,
      message: "product added",
      data: newCreatedProduct,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "error occured",
    });
  }
};
//fetch product
const fetchAllProduct = async (req, res) => {
  try {
    const listOfProducts = await ProductModel.find({});
    res.status(200).json({
      success: true,
      data: listOfProducts,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "error occured",
    });
  }
};
//update product
const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { image, title, description, category, brand, price, stock } =
      req.body;
    const findProduct = await ProductModel.findById(id);
    if (!findProduct)
      return res.status(500).json({
        success: false,
        message: "product not exist ",
      });

    findProduct.title = title || findProduct.title;
    findProduct.description = description || findProduct.description;
    findProduct.category = category || findProduct.category;
    findProduct.brand = brand || findProduct.brand;
    findProduct.price = price || findProduct.price;
    findProduct.image = image || findProduct.image;
    findProduct.stock = stock || findProduct.stock;

    await findProduct.save()
    res.status(200).json({
      success :true,
      data: findProduct
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "error occured",
    });
  }
};
//delate product
const deleteProduct = async (req, res) => {
  try {
    const {id} = req.params
    const findProduct = await ProductModel.findByIdAndDelete(id)
      if(!findProduct) return res.status(400).json({
        success: false,
        message :  "product not exist "
      })
      res.status(200).json({
        success :true,
        message : "product deleted succesfuly"
      })

   
   
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "error occured",
    });
  }
};

module.exports = {
  handleImageUpload,
  addProduct,
  fetchAllProduct,
  updateProduct,
  deleteProduct,
};
