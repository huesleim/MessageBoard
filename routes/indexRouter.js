const messages = [
    {
        text: "Hi there!",
        user: "Amando",
        added: new Date(),
    },
    {
        text: "Hello World!",
        user: "Charles",
        added: new Date(),
    },
];

const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
    res.render("index", { messages: messages });
    console.log("hit / route");
});

router.get("/new", (req, res) => {
    res.render("form");
    console.log("hit /new route");
});

router.post("/new", (req, res) => {
    const text = req.body.text;
    const user = req.body.user;
    messages.push({ text: text, user: user, added: new Date() });
    res.redirect("/");
});
module.exports = router;
