const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Testimonial = sequelize.define(
  "Testimonial",
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    patient_name: { type: DataTypes.STRING, allowNull: false },
    photo: { type: DataTypes.STRING },
    rating: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 5 },
    review: { type: DataTypes.TEXT, allowNull: false },
    is_approved: { type: DataTypes.BOOLEAN, defaultValue: false }
  },
  { tableName: "testimonials", underscored: true }
);

module.exports = Testimonial;
