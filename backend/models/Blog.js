const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Blog = sequelize.define(
  "Blog",
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    title: { type: DataTypes.STRING, allowNull: false },
    slug: { type: DataTypes.STRING, allowNull: false, unique: true },
    content: { type: DataTypes.TEXT("long"), allowNull: false },
    category: { type: DataTypes.STRING, allowNull: false },
    thumbnail: { type: DataTypes.STRING },
    published_at: { type: DataTypes.DATE }
  },
  { tableName: "blogs", underscored: true }
);

module.exports = Blog;
