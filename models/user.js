const mongoose = require("mongoose");
const Schema = mongoose.Schema;

let passportLocalMongoose = require("passport-local-mongoose");
if (passportLocalMongoose.default) {
  passportLocalMongoose = passportLocalMongoose.default;
}

const userSchema = new Schema({
  email: {
    type: String,
    required: true,
    unique: true
  },
  // username, hash, and salt will be added automatically
});

userSchema.plugin(passportLocalMongoose);

module.exports = mongoose.model("User", userSchema);

