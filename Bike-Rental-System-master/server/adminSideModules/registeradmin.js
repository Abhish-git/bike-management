// const mongoose = require('mongoose');
// const jwt = require('jsonwebtoken');
// const bcrypt = require('bcryptjs');

// // const Admin = require('../models/adminSchema');
// const adminSchema = require('../models/adminSchema');

// // const adminSchema = new mongoose.Schema({
// //   adminName: {
// //     type: String,
// //     required: true
// //   },
// //   email: {
// //     type: String,
// //     required: true,
// //     unique: true  // prevent duplicate admins
// //   },
// //   phone: {
// //     type: String,
// //     required: true
// //   },
// //   adminPassword: {
// //     type: String,
// //     required: true
// //   },
// //   tokens: [
// //     {
// //       token: {
// //         type: String
// //       }
// //     }
// //   ]
// // });

// // 🔑 Hash password before saving
// adminSchema.pre('save', async function (next) {
//   if (this.isModified('adminPassword')) {
//     this.adminPassword = await bcrypt.hash(this.adminPassword, 12);
//   }
//   next();
// });

// // 🔑 Generate auth token
// adminSchema.methods.generateAuthToken = async function () {
//   try {
//     let token = jwt.sign({ _id: this._id }, process.env.SECRET_KEY);
//     this.tokens = this.tokens.concat({ token });
//     await this.save();
//     return token;
//   } catch (err) {
//     console.log(err);
//   }
// };

// // const Admin = mongoose.model('Admin', adminSchema);
// module.exports = Admin;


const express = require('express');
const router = express.Router();
const Admin = require('../models/adminSchema');

// Example: Register a new admin
router.post('/register-admin', async (req, res) => {
  try {
    const { adminName, email, phone, adminPassword, cPassword } = req.body;

    // 1. Validate inputs
    if (!adminName || !email || !phone || !adminPassword || !cPassword) {
      return res.status(400).json({ error: "Please fill all fields" });
    }

    // 2. Check password match
    if (adminPassword !== cPassword) {
      return res.status(400).json({ error: "Passwords do not match" });
    }

    // 3. Check for existing admin
    const existingAdmin = await Admin.findOne({ email });
    if (existingAdmin) {
      return res.status(400).json({ error: "Admin already exists" });
    }

    // 4. Create and save admin
    const admin = new Admin({ adminName, email, phone, adminPassword });
    await admin.save();

    res.status(201).json({ message: "Admin registered successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;