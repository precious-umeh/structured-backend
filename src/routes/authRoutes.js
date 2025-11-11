// import modules
import express from "express";
import { body } from "express-validator";
import { authenticate, requireRole } from "../middlewares/auth-middleware";
import {
  changePassword,
  downgradeUser,
  getAllUsers,
  login,
  profile,
  promoteUser,
  register,
  registerAdmin,
} from "../controllers/auth-controller";

const router = express.Router();

// User registration
router.post(
  "/register",
  // express body vaidation midddleware to make sure vaild data is being provided
  [
    body("email").isEmail().withMessage("Valid email is required"),
    body("password")
      .isLength({ min: 6 })
      .withMessage("Password must be at least 6 characters long"),
  ],
  // registration controller to register the user
  register
);

// Admin registration
router.post(
  "/register-admin",
  // express body vaidation midddleware to make sure vaild data is being provided
  [
    body("email").isEmail().withMessage("Valid email is required"),
    body("password")
      .isLength({ min: 6 })
      .withMessage("Password must be at least 6 characters long"),
    body("adminSecret"),
    exists(),
  ],
  // registration controller to register the user
  registerAdmin
);

// Login (for all users)
router.post(
  "/login",
  // express body vaidation midddleware to make sure vaild data is being provided
  [
    body("email").isEmail().withMessage("Valid email is required"),
    body("password").exists(),
  ],
  // login user
  login
);

// Check user profile
router.get(
  "/profile",
  // auth middleware
  authenticate,
  // user profile contoller
  profile
);

// Change password
router.post(
  // route
  "/change-password",
  // auth middleware
  authenticate,
  // express body validation middleware to make sure valid data is being provided
  [
    body("currentPassword").exists(),
    body("password")
      .isLength({ min: 6 })
      .withMessage("Password must be at least 6 characters long"),
  ],
  // change password contoller
  changePassword
);

// Management endpoints (Admin only)
// Get all users
router.get(
  //route
  "/users",
  // auth middleware
  authenticate,
  // role middleware
  requireRole("admin"),
  // list users contoller
  getAllUsers
);

// Upgrade user to admin
router.post(
  // route
  "/users/upgrade",
  // auth middleware
  authenticate,
  // role middleware
  requireRole("admin"),
  //downgrade user controller
  promoteUser
);

// Downgrade user to admin
router.post(
  // route
  "/users/downgrade",
  // auth middleware
  authenticate,
  // role middleware
  requireRole("admin"),
  //downgrade user controller
  downgradeUser
);

export default router;
