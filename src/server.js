import express from 'express';
import { config } from 'dotenv';
import { connectDB, disconnectDB } from './configs.js/db.js';

import movieRoutes from './routes/movieRoutes.js';
import authRoutes from './routes/authRoutes.js';

config();
await connectDB();

const app = express();
app.use(express.json());

// Routes
app.use("/movies", movieRoutes);
app.use("/auth", authRoutes);

const PORT = 5001;

const server = app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

process.on("unhandledRejection", async (error) => {
    console.error("Unhandled Rejection:", error);
    server.close(async () => {
        await disconnectDB();
        process.exit(1);
    });
});

process.on("uncaughtException", async (error) => {
    console.error("Uncaught Exception:", error);
    await disconnectDB();
    process.exit(1);
});

process.on("SIGTERM", async () => {
    console.log("SIGTERM received");
    server.close(async () => {
        await disconnectDB();
        process.exit(0);
    });
});
