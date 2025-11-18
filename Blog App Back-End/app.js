const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const cors = require("cors");
const jwt = require("jsonwebtoken");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

// Models
const userModel = require("./models/users");
const postModel = require("./models/posts");

const app = express();
app.use(express.json());
app.use(cors());

// Ensure uploads folder exists
const uploadDir = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir);
app.use("/uploads", express.static(uploadDir));

// MongoDB Connection
mongoose.connect(
  "mongodb+srv://Aleena:Honda25@cluster0.qntblc.mongodb.net/blogAppDb?retryWrites=true&w=majority",
  { useNewUrlParser: true, useUnifiedTopology: true }
);

// Multer setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname)
});
const upload = multer({ storage });

// ---------------------- Auth Routes ----------------------

// Sign Up
app.post("/signup", async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;
    const existing = await userModel.findOne({ email });
    if (existing) return res.json({ status: "Email already exists" });

    const hashedPassword = bcrypt.hashSync(password, 10);
    const user = new userModel({ name, email, phone, password: hashedPassword });
    await user.save();
    res.json({ status: "success" });
  } catch (err) {
    res.status(500).json({ status: "error", error: err.message });
  }
});

// Sign In
app.post("/signin", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await userModel.findOne({ email });
    if (!user) return res.json({ status: "Invalid Email" });

    const valid = bcrypt.compareSync(password, user.password);
    if (!valid) return res.json({ status: "Incorrect Password" });

    const token = jwt.sign({ userId: user._id, email }, "blogApp", { expiresIn: "1d" });
    res.json({ status: "success", token, userId: user._id, name: user.name });
  } catch (err) {
    res.status(500).json({ status: "error", error: err.message });
  }
});

// ---------------------- Post Routes ----------------------

// Create Post
app.post("/create", upload.single("image"), (req, res) => {
  const token = req.headers.token;
  jwt.verify(token, "blogApp", async (err, decoded) => {
    try {
      if (!decoded || !decoded.userId) return res.status(401).json({ status: "Invalid Authentication" });

      const { Message } = req.body;
      const image = req.file ? req.file.filename : null;
      const post = new postModel({ Message, userId: decoded.userId, image });
      await post.save();
      res.json({ status: "success" });
    } catch (err) {
      res.status(500).json({ status: "error", error: err.message });
    }
  });
});

// View All Posts
app.post("/viewall", async (req, res) => {
  const token = req.headers.token;
  jwt.verify(token, "blogApp", async (err, decoded) => {
    try {
      if (!decoded) return res.status(401).json({ status: "Invalid Authentication" });

      const posts = await postModel
        .find()
        .populate("userId", "name email")
        .populate("comments.userId", "name")
        .sort({ postedDate: -1 });
      res.json(posts);
    } catch (err) {
      res.status(500).json({ status: "Server Error", error: err.message });
    }
  });
});

// View My Posts
app.post("/viewmypost", async (req, res) => {
  const token = req.headers.token;
  jwt.verify(token, "blogApp", async (err, decoded) => {
    try {
      if (!decoded) return res.status(401).json({ status: "Invalid Authentication" });

      const posts = await postModel
        .find({ userId: decoded.userId })
        .populate("userId", "name email")
        .populate("comments.userId", "name")
        .sort({ postedDate: -1 });
      res.json(posts);
    } catch (err) {
      res.status(500).json({ status: "Server Error", error: err.message });
    }
  });
});

// Delete Post
app.delete("/deletepost/:postId", (req, res) => {
  const token = req.headers.token;
  const { postId } = req.params;
  jwt.verify(token, "blogApp", async (err, decoded) => {
    try {
      if (!decoded) return res.status(401).json({ status: "Invalid Authentication" });
      const post = await postModel.findById(postId);
      if (!post) return res.status(404).json({ status: "Post not found" });
      if (String(post.userId) !== decoded.userId) return res.status(403).json({ status: "Unauthorized" });

      if (post.image) {
        const imagePath = path.join(uploadDir, post.image);
        if (fs.existsSync(imagePath)) fs.unlinkSync(imagePath);
      }

      await postModel.findByIdAndDelete(postId);
      res.json({ status: "Post deleted successfully" });
    } catch (err) {
      res.status(500).json({ status: "Server Error", error: err.message });
    }
  });
});

// Like a Post
app.post("/like/:postId", async (req, res) => {
  const token = req.headers.token;
  const { postId } = req.params;
  jwt.verify(token, "blogApp", async (err, decoded) => {
    try {
      if (!decoded) return res.status(401).json({ status: "Invalid Authentication" });
      const post = await postModel.findById(postId);
      if (!post) return res.status(404).json({ status: "Post not found" });

      const index = post.likes.findIndex(u => String(u) === decoded.userId);
      if (index === -1) post.likes.push(decoded.userId);
      else post.likes.splice(index, 1);

      await post.save();
      res.json({ status: "success", likes: post.likes.length });
    } catch (err) {
      res.status(500).json({ status: "Server Error", error: err.message });
    }
  });
});

// Add Comment
app.post("/comment/:postId", async (req, res) => {
  const token = req.headers.token;
  const { postId } = req.params;
  const { comment } = req.body;
  jwt.verify(token, "blogApp", async (err, decoded) => {
    try {
      if (!decoded) return res.status(401).json({ status: "Invalid Authentication" });
      const post = await postModel.findById(postId);
      if (!post) return res.status(404).json({ status: "Post not found" });

      post.comments.push({ userId: decoded.userId, comment });
      await post.save();
      res.json({ status: "success", comments: post.comments });
    } catch (err) {
      res.status(500).json({ status: "Server Error", error: err.message });
    }
  });
});

app.listen(3030, () => console.log("Server started on port 3030"));
