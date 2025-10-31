import multer from "multer"; // Multer helps the server to handle file uploads from the client to the server.
import path from "path"; // It helps work with file and folder paths(like joining folder names and getting file extensions)in a safe, cross-platform way.
import fs from "fs"; // File system - it allows us to interact with our computer's files and folders, by checking if a folder exists or to create one.

// Setup uploads directory
const uploadsFolder = "src/uploads";
if (!fs.existsSync(uploadsFolder)) {
  fs.mkdirSync(uploadsFolder, { recursive: true }); // Recursive means it should follow the parents-child pattern.
} /*
 --- The if statement checks if the uploads folder exists. If it doesn't, the code creates it using fs.mkdirSync().
 --- The { recursive: true } option ensures that even if the folder is inside another folder that doesn’t exist yet, Node will create all of them.
  Example: If you were to make /images/uploads, “recursive” means it would also create /images automatically if it doesn’t exist.
*/

// Configure uploaded file destination
function setDestination(req, file, cb) {
  cb(null, uploadsFolder);
} // Tells multer where to save the uploaded file.

// Generate unique file name
function generateFilename(req, file, cb) {
  const name =
    Date.now() +
    "-" +
    Math.round(Math.random() * 1e8) +
    path.extname(file.originalname);
  cb(null, name);
} /*
 --- this function tells multer what to name the uploaded file
  -- Date.now() adds the current timestamp to make it unique.
  -- Math.round(...) adds a rounded random number and multiplies it by 100,000,000.
  -- path.extname(...) keeps the original file’s extension (like .jpg, .png, etc).
  -- cb(...) tells multer "No error, here's the filename to use."
*/

// Configure Storage
const storage = multer.diskStorage({
  destination: setDestination, // Where to save the files
  filename: generateFilename, // What to name the files
});

// Filter file - the function is used to check if the photo is the right type of which only images are allowed.
function filterFiles(req, file, cb) {
  // Set allowed extensions
  const allowed = /jpeg|jpg|png|gif/;

  // Test if file matches the allowed extension names
  const extensionName = allowed.test(
    path.extName(file.originalname).toLowerCase()
  );

  // Test if file type matches allowed file types
  const mimetype = allowed.test(file.mimetype);

  // Return result in boolean based on the results of the tests
  if (extensionName && mimetype) {
    cb(null, true);
  } else {
    cb(new Error("Only images are allowed"));
  } /*
   --- If both checks pass (extension and type are allowed), accept the upload.
   --- Otherwise, reject it and show an error saying only image files are allowed.
  */
}

const uploadFile = multer({ storage, fileFilter: filterFiles }); /*
 --- The storage option is used to tell multer where to save the uploaded file. It uses the storage function to save the file.
 --- The fileFilter option is used to filter the files before they are saved. It uses the filterFiles function to check if the file is allowed.
 */

export default uploadFile;
