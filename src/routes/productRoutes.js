import express from "express";
import {
  addProduct,
  deleteProduct,
  getAllProducts,
  getProduct,
  updateProduct,
} from "../controllers/product-controller.js";
import uploadFile from "../middlewares/file-upload.js";

const router = express.Router();

router.get("/product", getAllProducts);
router.get("/product/:id", getProduct);
router.post("/product", uploadFile.array("images", 10), addProduct);
router.patch("/product/:id", uploadFile.array("images", 10), updateProduct);
router.delete("/product/:id", deleteProduct);

export default router;

/*
--- .array(fieldname, maxCount) is a Multer helper that:

Accepts multiple files uploaded under the same form field name (fieldname).

Saves up to maxCount files. If the client uploads more than maxCount, Multer will throw an error (MulterError: LIMIT_UNEXPECTED_FILE).

After handling uploads, it attaches an array of file objects on req.files (note: not req.file — that’s for single uploads).

In your code: uploadFile.array("images", 10) means:

Look for form input(s) named "images" (e.g., <input type="file" name="images" multiple>).

Accept up to 10 files from that field.

Save them using the storage rules you defined in file-upload.js.

After success, req.files will be an array like:

[
  {
    fieldname: 'images',
    originalname: 'photo1.jpg',
    encoding: '7bit',
    mimetype: 'image/jpeg',
    destination: './uploads',
    filename: '163...-32423423.jpg',
    path: 'uploads/163...-32423423.jpg',
    size: 12345
  },
  ...
]
*/
