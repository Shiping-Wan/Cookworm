const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const voteSchema = new Schema({
    "user": {type: Schema.Types.ObjectId, ref: "User", required: true},
    "contentType": {type: String, enum: ["texts", "recipes"], required: true},
    "contentId": {type: Number, required: true},
    "flavor": {type: Schema.Types.ObjectId, ref: "Flavor"},
    "texture": {type: Schema.Types.ObjectId, ref: "Texture"}
});

// Makes sure ONE vote per user per content
voteSchema.index(
    { user: 1, contentType: 1, contentId: 1 },
    { unique: true }
);

module.exports = mongoose.model("Vote", voteSchema);