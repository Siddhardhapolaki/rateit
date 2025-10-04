const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("rateit", "root", "Siddhardha@12345", {
  host: "localhost",
  dialect: "mysql",
});

sequelize.authenticate()
  .then(() => console.log("✅ Database connected"))
  .catch(err => console.log("❌ DB connection error: " + err));

module.exports = sequelize;
