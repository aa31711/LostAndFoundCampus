const mysql = require("mysql2");
const fs = require("node:fs");

const pool = mysql.createPool({

  host: process.env.DB_HOST,

  port: Number(process.env.DB_PORT || 3306),

  user: process.env.DB_USER,

  password: process.env.DB_PASSWORD,

  database: process.env.DB_NAME,

  ...(process.env.DB_SERVER_PUBLIC_KEY_PATH
    ? {
        serverPublicKey: fs.readFileSync(
          process.env.DB_SERVER_PUBLIC_KEY_PATH
        )
      }
    : {}),

  waitForConnections: true,

  connectionLimit: 10,

  queueLimit: 0

});

module.exports = pool.promise();