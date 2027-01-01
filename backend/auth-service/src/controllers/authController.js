const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const authModel = require("../models/authModel");


// REGISTER

const register = async (req, res) => {

  try {

    const {
      first_name,
      last_name,
      email,
      password
    } = req.body || {};

    if (
      typeof first_name !== "string" ||
      typeof last_name !== "string" ||
      typeof email !== "string" ||
      typeof password !== "string" ||
      !first_name.trim() ||
      !last_name.trim() ||
      !email.trim()
    ) {

      return res.status(400).json({

        success: false,

        message: "All fields are required"

      });

    }


    const normalizedEmail =
      email.trim().toLowerCase();


    // Validate Email

    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)
    ) {

      return res.status(400).json({

        success: false,

        message: "Invalid email address"

      });

    }


    // Validate Password

    if (
      password.length < 8 ||
      Buffer.byteLength(password, "utf8") > 72
    ) {

      return res.status(400).json({

        success: false,

        message: "Password must have at least 8 characters and at most 72 bytes"

      });

    }


    // Check Existing User

    const existingUser =
      await authModel.findUserByEmail(
        normalizedEmail
      );

    if (existingUser) {

      return res.status(400).json({

        success: false,

        message: "Email already exists"

      });

    }


    // Hash Password

    const hashedPassword =
      await bcrypt.hash(password, 10);


    // Create User

    await authModel.createUser(

      first_name.trim(),

      last_name.trim(),

      normalizedEmail,

      hashedPassword

    );


    return res.status(201).json({

      success: true,

      message: "User registered successfully"

    });

  } catch (error) {

    if (error.code === "ER_DUP_ENTRY") {

      return res.status(400).json({

        success: false,

        message: "Email already exists"

      });

    }

    console.error(error.message);

    return res.status(500).json({

      success: false,

      message: "Registration failed"

    });

  }

};


// LOGIN

const login = async (req, res) => {

  try {

    const {
      email,
      password
    } = req.body || {};


    if (
      typeof email !== "string" ||
      typeof password !== "string" ||
      !email.trim() ||
      !password
    ) {

      return res.status(400).json({

        success: false,

        message: "Email and password are required"

      });

    }


    const user =
      await authModel.findUserByEmail(
        email.trim().toLowerCase()
      );


    if (!user) {

      return res.status(401).json({

        success: false,

        message: "Invalid credentials"

      });

    }


    // Verify Password

    const isMatch =
      Buffer.byteLength(password, "utf8") <= 72 &&
      await bcrypt.compare(

        password,

        user.password

      );


    if (!isMatch) {

      return res.status(401).json({

        success: false,

        message: "Invalid credentials"

      });

    }


    // Check Account Status

    if (user.status !== "active") {

      return res.status(403).json({

        success: false,

        message: "Account is inactive"

      });

    }


    // Generate JWT Token

    const token = jwt.sign(

      {

        user_id: user.user_id,

        email: user.email,

        role: user.role

      },

      process.env.JWT_SECRET,

      {

        algorithm: "HS256",

        expiresIn: "7d"

      }

    );


    return res.status(200).json({

      success: true,

      token,

      user: {

        user_id: user.user_id,

        first_name: user.first_name,

        last_name: user.last_name,

        email: user.email,

        role: user.role

      }

    });

  } catch (error) {

    console.error(error.message);

    return res.status(500).json({

      success: false,

      message: "Login failed"

    });

  }

};


module.exports = {

  register,

  login

};