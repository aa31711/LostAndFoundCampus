require("dotenv").config();

const app = require("./src/app");

const db = require("./src/config/db");

const PORT = Number(
  process.env.PORT || 3001
);


// Start Authentication Service

const startServer = async () => {

  try {

    if (!process.env.JWT_SECRET) {

      throw new Error("JWT_SECRET is missing");

    }


    await db.query("SELECT 1");


    console.log(
      "Authentication Database connected"
    );


    const server = app.listen(PORT, () => {

      console.log(
        `Authentication Service running on port ${PORT}`
      );

    });


    server.on("error", (error) => {

      console.error(error.message);

      process.exit(1);

    });

  } catch (error) {

    console.error(

      "Authentication Service error:",

      error.message

    );

    process.exit(1);

  }

};


startServer();