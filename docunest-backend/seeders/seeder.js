const path = require("path");
const dotenv = require("dotenv");

dotenv.config({ path: path.resolve(__dirname, "..", ".env") });

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("../models/User");
const Role = require("../models/Role");

const mongoUri = process.env.MONGO_URI || process.env.MONGODB_URI;
if (!mongoUri) {
  console.error("MONGO_URI or MONGODB_URI is required in .env");
  process.exit(1);
}

mongoose.connect(mongoUri);

const createRole = async (name, description, permissions = []) => {
  let role = await Role.findOne({ name });
  if (!role) {
    role = await Role.create({ name, description, permissions });
  }
  return role;
};

const seedUsers = async () => {
  try {
    const adminEmail = process.env.SEED_ADMIN_EMAIL || "admin@gmail.com";
    const userEmail = process.env.SEED_USER_EMAIL || "user@gmail.com";

    const adminRole = await createRole("admin", "Administrator role", [
      "manage_users",
      "manage_roles",
    ]);
    const userRole = await createRole("user", "Regular user role", [
      "read_content",
    ]);

    const adminExists = await User.findOne({ email: adminEmail });
    if (!adminExists) {
      const adminPassword = await bcrypt.hash("Admin@123", 10);
      await User.create({
        name: "Super Admin",
        email: adminEmail,
        password: adminPassword,
        role: adminRole._id,
      });
      console.log("Admin user created:", adminEmail);
    } else {
      console.log("Admin already exists:", adminEmail);
    }

    const normalUser = await User.findOne({ email: userEmail });
    if (!normalUser) {
      const userPassword = await bcrypt.hash("User@123", 10);
      await User.create({
        name: "Regular User",
        email: userEmail,
        password: userPassword,
        role: userRole._id,
      });
      console.log("Regular user created:", userEmail);
    } else {
      console.log("Regular user already exists:", userEmail);
    }

    process.exit(0);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedUsers();