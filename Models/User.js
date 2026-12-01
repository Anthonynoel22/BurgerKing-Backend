import { model } from "mongoose";

const User = model("User", {
    username: String,
    token: String,
    hash: String,
});

export default User;