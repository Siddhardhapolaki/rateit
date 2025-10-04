const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const sequelize = require("./config/db");

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/auth", require("./routes/authroutes"));

app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

// Sync DB
sequelize.sync()
  .then(() => console.log("✅ Database synced"))
  .catch(err => console.log("❌ Error: " + err));

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
