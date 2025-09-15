const dotenv = require('dotenv');
const mongoose = require("mongoose");
const express = require('express');
const cookieParser = require("cookie-parser");
const cors = require('cors');

// Load environment variables
// dotenv.config({ path: './config.env' });
dotenv.config();

const app = express();

// ✅ MongoDB connection
mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => console.log(" MongoDB connected"))
.catch((err) => console.error(" MongoDB connection error:", err));

// Middlewares
app.use(express.json());
app.use(cookieParser());
app.use(cors());

// Routes
app.use(require('./router/auth'));

// Serve uploads folder (for images, files, etc.)
app.use("/uploads", express.static("uploads"));

// Port
// const PORT = process.env.PORT || 5000;
const PORT = 5000;

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Server is running on port ${PORT}`);
});
