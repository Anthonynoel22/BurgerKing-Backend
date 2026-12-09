import User from "../Models/User.js";

const isAuthenticated = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader) {
            return res.status(401).json({ error: "Unauthorized" });
        }

        const token = authHeader.replace("Bearer ", "").trim();

        const user = await User.findOne({ token });
        if (!user) {
            return res.status(401).json({ error: "Unauthorized" });
        }

        req.user = user;
        return next();
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

export default isAuthenticated;
