const express = require("express");

const app = express();

app.use(express.json());

const indexRoutes = require("./routes/indexRoutes");
const authRoutes = require("./routes/authRoutes");

app.use("/", indexRoutes);
app.use("/", authRoutes);

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server Running on http://localhost:${PORT}`);
});