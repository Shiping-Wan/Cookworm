const mongoose = require("mongoose");
const Schema = mongoose.Schema;

var flavorSchema = new Schema({
    "flavor" : {type: String, required: true, ref: "Flavor"}
});

module.exports = mongoose.model("Flavor", flavorSchema);
