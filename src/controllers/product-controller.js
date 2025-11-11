import Product from "../models/product-model.js";

// Add Product
export async function addProduct(req, res) {
  try {
    const {
      name,
      price,
      discountedPrice,
      description,
      quantity,
      brand,
      category,
    } = req.body;
    const imagesPath = req.files
      ? req.files.map((file) => `/uploads/${file.filename}`)
      : [];
    const product = new Product({
      name,
      price,
      discountedPrice,
      description,
      quantity,
      images: imagesPath,
      brand,
      category,
    });
    const savedProduct = await product.save();
    res
      .status(201)
      .json({ message: "Product created successfully", product: savedProduct });
  } catch (error) {
    res
      .status(400)
      .json({ message: "Error creating product", error: error.message });
  }
}

//get all products
export async function getAllProducts(req, res) {
  try {
    const products = await Product.find();
    if (!products) {
      return res
        .status(404)
        .json({ message: "Products not available, Please add" });
    }
    res.status(200).json(products);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error retrieving product", error: error.message });
  }
}

// get one product by id
export async function getProduct(req, res) {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Products not found" });
    }
    res.status(200).json(product);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error retrieving product", error: error.message });
  }
}

// update product
export async function updateProduct(req, res) {
  try {
    const { name, price, discountedPrice, description, quantity } = req.body;
    const imagesPath = req.files
      ? req.files.map((file) => `/uploads/${file.filename}`)
      : [];
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      {
        $set: {
          name,
          price,
          discountedPrice,
          description,
          quantity,
          images: imagesPath,
          brand,
          category,
        },
      },
      { new: true, runValidators: true }
      /*
      --- By default, when you update a document using findByIdAndUpdate(), Mongoose returns the old (original) document — 
      the one before the update was applied. But when we use the keyword "new: true" we are telling mongoose after 
      updating, return the new updated document instead of the old one.

      --- By default, when updating a document, Mongoose does not run the schema validators (the validation rules you 
      defined in your model, like required, minLength, max, etc). That means you could accidentally update a document 
      with invalid data, and Mongoose wouldn’t complain. So, when we set the "runValidators: true" we are telling 
      mongoose to please check the updated data against the schema rules before saving it. If something violates a rule 
      (e.g., a required field is missing or a number is out of range), the update will fail, and the catch block will 
      handle the error.
      */
    );
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res
      .status(201)
      .json({ message: "Product updated successfully", product: product });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error updating product", error: error.message });
  }
}

// delete product
export async function deleteProduct(req, res) {
  try {
    const deletedProduct = await Product.findByIdAndDelete(req.params.id);
    if (!deletedProduct) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.status(200).json({ message: "Product deleted successfully" });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error updating product", error: error.message });
  }
}
