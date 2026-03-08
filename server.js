import express from "express";
import dotenv from "dotenv";

import logger from "./middleware/logger.js";
import courseRoutes from "./routes/courses.js";

dotenv.config();

const app = express();

app.use(express.json());


// Middleware
app.use(logger);


// Routes
app.use("/", courseRoutes);


const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});