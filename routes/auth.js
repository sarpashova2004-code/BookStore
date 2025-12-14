import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const router = express.Router();


// REGISTER
router.post("/register", async (req, res) => {
    const { first_name, last_name, phone, password } = req.body;

    const hash = await bcrypt.hash(password, 10);

    const user = await User.create({
        first_name,
        last_name,
        phone,
        password: hash
    });

    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET);

    res.json({ user, token });
});

// LOGIN
router.post("/login", async (req, res) => {
    const { phone, password } = req.body;

    const user = await User.findOne({ phone });
    if (!user) return res.status(400).json({ msg: "User not found" });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.json({ msg: "Wrong password" });

    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET);

    res.json({ user, token });
});

// REFRESH
router.post("/refresh", (req, res) => {
    res.send("Refresh token placeholder");
});

// LOGOUT
router.post("/logout", (req, res) => {
    res.send("Logout placeholder");
});

module.exports = router;

