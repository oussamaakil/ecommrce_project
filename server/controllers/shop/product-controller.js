const Product = require("../../models/Product");


const fetchProductDetails = async(req, res) => {
  try {
    const {id} = req.params
    const product = await Product.findById(id)
     if(!product) return res.status(500).json({
        success: false,
        message:'product no found'
      })
     
     return res.status(200).json({
      success: true,
      data: product
     })

  } catch (err) {
    res.status(500).json({
      success:false,
      message: 'some error occured '
    })
    
  }
}

const fetchFilterdProduct = async (req, res) => {
  try {
    const {
      category = [],
      brand = [],
      sortBy = "price-lowtohight",
    } = req.query;
    let filters = {};

    if (category.length) {
      filters.category = { $in: category.split(",") };
    }

    if (brand.length) {
      filters.brand = { $in: brand.split(",") };
    }

    let sort = {};

    switch (sortBy) {
      case "price-lowtohight":
        sort.price = 1;

        break;
      case "price-highttolow":
        sort.price = -1;

        break;
      case "title-atoz":
        sort.title = 1;

        break;
      case "title-ztoa":
        sort.title = -1;

        break;

      default:
        sort.price = 1;
        break;
    }

    const products = await Product.find(filters).sort(sort);
    res.status(200).json({
      success: true,
      data: products,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({
      success: false,
      message: "error occured",
    });
  }
};



module.exports = { fetchFilterdProduct, fetchProductDetails };
