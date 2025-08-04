const bcrypt = require("bcryptjs");
const User  = require("../models/User.js")
const jwt = require("jsonwebtoken")


exports.signup = async (req, res) => {
  try {
    const { name, username, email, password, phone, gender } = req.body;

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const toBeCreated = new User({
      name,
      email,
      username,
      password: hashedPassword,
      phone,
      gender,
    });
    const user = await toBeCreated.save();

    res.json({ msg: "User successfully created", userId: user._id });
  } catch (error) {
    console.error(error);
    res.status(500).send("Error creating user");
  }
};

exports.signin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email: email });
    if (!user) {
      return res.status(404).send("User not found");
    }

    const matched = await bcrypt.compare(password, user.password);
    if (!matched) {
      return res.status(401).send("Wrong password");
    }

    // ✅ Sign only necessary information
    const payload = {
      userId: user._id,
      email: user.email,
    };
    const token = jwt.sign(payload, process.env.SECRET, {
      expiresIn: "1h",
    });

    res.json({
      token,
      userId: user._id,
      username: user.username,
      msg: "Signed in successfully",
    });
  } catch (error) {
    console.error(error);
    res.status(500).send("Error signing in");
  }
};