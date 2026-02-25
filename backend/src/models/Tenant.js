
const { DataTypes } = require("sequelize");
const sequelize = require("../db");

const Tenant = sequelize.define("Tenant", {
  name:  { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, allowNull: false, unique: true },
  phone: { type: DataTypes.STRING, allowNull: false, },
  photo_url: { type: DataTypes.STRING },
  link:  { type: DataTypes.STRING, allowNull: true, },
});

module.exports = Tenant;