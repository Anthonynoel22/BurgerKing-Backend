const mongoose = require("mongoose");

const User = mongoose.model("User", {
    username: String,
    token: String,
    hash: String,
});

module.exports = User;