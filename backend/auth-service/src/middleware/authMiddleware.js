const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {

  try {

    const authHeader = req.headers.authorization;

    if (
      !authHeader ||
      !authHeader.startsWith("Bearer ")
    ) {

      return res.status(401).json({

        success: false,

        message: "Authentication required"

      });

    }

    const token = authHeader.slice(7);

    const decoded = jwt.verify(

      token,

      process.env.JWT_SECRET,

      { algorithms: ["HS256"] }

    );

    req.user = decoded;

    next();

  } catch (error) {

    return res.status(401).json({

      success: false,

      message: "Invalid or expired token"

    });

  }

};

module.exports = authMiddleware;