var mongoose = require("mongoose");
var Schema = mongoose.Schema;

var textureSchema = new Schema({
    "texture" : {type: String, required: true, ref: "Texture"}
});

module.exports = mongoose.model("Texture", textureSchema);
