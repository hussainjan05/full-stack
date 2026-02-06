import User from "../models/userModel.js";

// export const createUser = async (req, res) => {
//   try {
//     const { name, email } = req.body;
//     if (!name || !email) return res.status(400).json({ message: "Name and Email required" });

//     const existingUser = await User.findOne({ email });
//     if (existingUser) return res.status(400).json({ message: "Email already exists" });

//     const user = await User.create({ name, email });
//     res.status(201).json(user);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

export const createUser = async (req, res) => {
  try {
    console.log("REQ BODY:", req.body); // <- Add this line
    const { name, email } = req.body;
    if (!name || !email) return res.status(400).json({ message: "Name and Email required" });

    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ message: "Email already exists" });

    const user = await User.create({ name, email });
    res.status(201).json(user);
  } catch (error) {
    console.error(error); // <- Add this line
    res.status(500).json({ message: error.message });
  }
};


export const getUsers = async (req, res) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
