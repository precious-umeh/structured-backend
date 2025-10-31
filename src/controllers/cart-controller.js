import Product from "../models/product-model";
import Cart from "../models/cart-model";
import calculateTotal from "../helpers/helpers";

export async function addToCart(req, res) {
  try {
    const { productId, quantity } = req.body;
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: "Product not available" });
    }
    let cart = await cart.findOne();
    if (!cart) {
      cart = new Cart({ items: [] });
    }
    const existingItem = cart.items.find(
      (item) => item.productId.toString() === productId
    );
    if (existingItem) {
      existingItem.quantity += quantity || 1;
    } else {
      cart.items.push({
        productId: productId,
        name: product.name,
        price: product.price,
        discountPrice: product.discountPrice,
        quanity: quantity || 1,
        images: product.images,
        maxQuantity: product.quantity,
      });
    }
    cart.totalPrice = calculateTotal(cart.items);
    await cart.save();
    res
      .status(200)
      .json({ message: "Product added to cart successfully", cart });
  } catch (error) {
    res.status(500).json({
      message: "Error adding product to cart",
      error: error.message,
    });
  }
}

// Get all items in cart
export async function getCart(req, res) {
  try {
    const cart = await Cart.findOne();
    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }
    res.status(200).json({ message: "Cart successfully retrieved", cart });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error retrieving cart", error: error.message });
  }
}

// Update item quantity in cart
export async function updateCartItem(req, res) {
  try {
    const { productId, quantity } = req.body;
    if (!productId || !quantity) {
      return res
        .status(400)
        .json({ message: "Product ID and quantity are required" });
    }
    let cart = await Cart.findOne();
    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }
    const item = cart.items.find(
      (item) => item.productId.toString() === productId
    );
    if (!item) {
      return res.status(404).json({ message: "Item not found in cart" });
    }
    item.quantity = quantity;
    cart.totalPrice = calculateTotal(cart.items);
    await cart.save();
    res.status(200).json({ message: "Cart item updated successfully", cart });
  } catch (error) {
    res.status(500).json({
      message: "Error updating cart",
      error: error.message,
    });
  }
}

// Remove item from cart
export async function removeFromCart(req, res) {
  try {
    const { productId } = req.body;
    let cart = await Cart.findOne();
    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }
    cart.items = cart.items.filter(
      (item) => item.productId.toString() !== productId
    );
    cart.totalPrice = calculateTotal(cart.items);
    await cart.save();
    res.status(200).json({ message: "Product removed from cart successfully" });
  } catch (error) {
    res.status(500).json({
      message: "Error removing product from cart",
      error: error.message,
    });
  }
}

// Clear cart
export async function clearCart(req, res) {
  try {
    await Cart.deleteMany({});
    res.status(200).json({ message: "Cart cleared successfully" });
  } catch (error) {
    res
      .status(500)
      .json({ mesage: "Error clearing cart", error: error.message });
  }
}
