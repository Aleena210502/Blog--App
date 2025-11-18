const mongoose = require("mongoose");

const commentSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "users" },
  comment: String,
  commentedAt: { type: Date, default: Date.now }
});

const postSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "users" },
  Message: String,
  image: String,
  likes: [{ type: mongoose.Schema.Types.ObjectId, ref: "users" }],
  comments: [commentSchema],
  postedDate: { type: Date, default: Date.now }
});

module.exports = mongoose.model("posts", postSchema);

module.exports = mongoose.model("posts", postSchema);
