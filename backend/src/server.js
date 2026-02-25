
require("dotenv").config();
const express = require("express");
const sequelize = require("./db");

require("./models/Tenant");
require("./models/RentalHistory");
require("./models/TenancyScore");

const app = express();
app.use(express.json());

const cors = require("cors");
app.use(cors());

app.use("/api/tenants",         require("./tenant/routes/tenants"));
app.use("/api/rental-history",  require("./tenant/routes/rentalHistory"));
app.use("/api/tenancy-scores",  require("./tenant/routes/tenancyScores"));

const PORT = process.env.PORT || 3000;

sequelize.sync({ alter: true }).then(() => {
  app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
}).catch(err => console.error("DB connection failed:", err));