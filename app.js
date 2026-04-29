const express = require("express");
const app = express();
const port = 3000;
const router = require("./routes/indexRouter.js");

app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");
app.use("/", router);
app.listen(port, (error) => {
    if (error) {
        throw error;
    }
});
