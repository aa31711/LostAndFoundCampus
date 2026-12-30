const express = require("express");

const router = express.Router();

const authController =
  require("../controllers/authController");

const authMiddleware =
  require("../middleware/authMiddleware");


// Register

router.post(

  "/register",

  authController.register

);


// Login

router.post(

  "/login",

  authController.login

);


// Authentication Test

router.get("/test", (req, res) => {

  res.status(200).json({

    success: true,

    message: "Auth route working"

  });

});


// Protected Profile

router.get(

  "/profile",

  authMiddleware,

  (req, res) => {

    res.status(200).json({

      success: true,

      user: req.user

    });

  }

);


module.exports = router;