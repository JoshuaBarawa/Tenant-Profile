
const { DataTypes } = require("sequelize");
const sequelize = require("../db");
const Tenant = require("./Tenant");

const RentalHistory = sequelize.define("RentalHistory", {
  property_address: { type: DataTypes.STRING, allowNull: false },
  country:          { type: DataTypes.STRING },
  lease_start:      { type: DataTypes.DATEONLY, allowNull: false },
  lease_end:        { type: DataTypes.DATEONLY },
  monthly_rent:     { type: DataTypes.FLOAT, allowNull: false },
  status: {
    type: DataTypes.ENUM("active", "expired", "terminated"),
    defaultValue: "active",
  },
});

Tenant.hasMany(RentalHistory, { foreignKey: "tenant_id", onDelete: "CASCADE" });
RentalHistory.belongsTo(Tenant, { foreignKey: "tenant_id" });

module.exports = RentalHistory;