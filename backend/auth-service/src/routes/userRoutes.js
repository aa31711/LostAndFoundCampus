const express = require("express");

const router = express.Router();

const userController =
  require("../controllers/userController");

const authMiddleware =
  require("../middleware/authMiddleware");


// Admin Authorization Middleware

const adminMiddleware = (req, res, next) => {

  if (req.user.role !== "admin") {

    return res.status(403).json({

      success: false,

      message: "Admin access only"

    });

  }

  next();

};


// Get All Users - Admin Only

router.get(

  "/",

  authMiddleware,

  adminMiddleware,

  userController.getUsers

);


module.exports = router;