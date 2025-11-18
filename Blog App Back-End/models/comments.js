const Mongoose = require("mongoose")

const commentSchema = Mongoose.Schema({
    postId: { type: Mongoose.Schema.Types.ObjectId, ref: "posts" },
    userId: { type: Mongoose.Schema.Types.ObjectId, ref: "users" },
    text: String,
    commentedDate: { type: Date, default: Date.now }
})

module.exports = Mongoose.model("comments", commentSchema)
