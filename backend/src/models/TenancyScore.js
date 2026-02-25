
const { DataTypes } = require("sequelize");
const sequelize = require("../db");
const Tenant = require("./Tenant");

const TenancyScore = sequelize.define("TenancyScore", {
  score:       { type: DataTypes.FLOAT, allowNull: false },   
  rating_label:{ type: DataTypes.STRING },                
  verified_by: { type: DataTypes.STRING },                  
  review_date: { type: DataTypes.DATEONLY },
});

Tenant.hasMany(TenancyScore, { foreignKey: "tenant_id", onDelete: "CASCADE" });
TenancyScore.belongsTo(Tenant, { foreignKey: "tenant_id" });

module.exports = TenancyScore;