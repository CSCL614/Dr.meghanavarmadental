const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Clinic = sequelize.define(
  "Clinic",
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    name: { type: DataTypes.STRING, allowNull: false },
    address: { type: DataTypes.STRING, allowNull: false },
    city: { type: DataTypes.STRING, allowNull: false },
    state: { type: DataTypes.STRING, allowNull: false },
    phone: { type: DataTypes.STRING, allowNull: false },
    map_link: { type: DataTypes.STRING },
    working_hours: { type: DataTypes.TEXT }
  },
  { tableName: "clinics", underscored: true }
);

module.exports = Clinic;
