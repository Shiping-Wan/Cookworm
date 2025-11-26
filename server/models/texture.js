const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const textureSchema = new Schema({
    "texture" : {type: String, required: true, ref: "Texture"}
});

module.exports = mongoose.model("Texture", textureSchema);
