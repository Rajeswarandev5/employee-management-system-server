require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const User = require("./models/User");

mongoose.connect(process.env.MONGO_URI);

const createUser = async () => {
  const hashPassword =
    await bcrypt.hash("123456", 10);

  await User.create({
    email: "admin@gmail.com",
    password: hashPassword,
  });

  console.log("Admin Created");

  process.exit();
};

createUser();