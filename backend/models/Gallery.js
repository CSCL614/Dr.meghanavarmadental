const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Gallery = sequelize.define(
  "Gallery",
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    before_image: { type: DataTypes.STRING, allowNull: false },
    after_image: { type: DataTypes.STRING, allowNull: false },
    treatment: { type: DataTypes.STRING, allowNull: false }
  },
  { tableName: "gallery", underscored: true }
);

module.exports = Gallery;
