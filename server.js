const express = require("express");
const connectDB = require("./config/db");
const logger = require("./middleware/logger");

const app = express();
connectDB();

app.use(express.json());
app.use(logger);

app.use("/api/shipments", require("./routes/shipmentRoutes"));

app.listen(5000, () => {
    console.log("Server running on port 5000");
});