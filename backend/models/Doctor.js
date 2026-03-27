const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Doctor = sequelize.define(
  "Doctor",
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    name: { type: DataTypes.STRING, allowNull: false },
    photo: { type: DataTypes.STRING },
    qualification: { type: DataTypes.STRING, allowNull: false },
    specialization: { type: DataTypes.STRING, allowNull: false },
    experience: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 1 },
    bio: { type: DataTypes.TEXT }
  },
  { tableName: "doctors", underscored: true }
);

module.exports = Doctor;
