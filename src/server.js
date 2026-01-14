import express from 'express';
import { config } from 'dotenv';
import { connectDB, disconnectDB } from './configs.js/db.js';

import movieRoutes from './routes/movieRoutes.js';
import authRoutes from './routes/authRoutes.js';
import watchlistRoutes from './routes/watchlistRoutes.js';

config();
await connectDB();

const app = express();

// Body Parsing Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API Routes
app.use("/movies", movieRoutes);
app.use("/auth", authRoutes);
app.use("/watchlist", watchlistRoutes);

const PORT = 5001;

const server = app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});


// HANDLE UNHANDLED PROMISE REJECTIONS
process.on("unhandledRejection", async (error) => {
    console.error("Unhandled Rejection:", error);
    server.close(async () => {
        await disconnectDB();
        process.exit(1);
    });
});

// HANDLE UNCAUGHT EXCEPTIONS
process.on("uncaughtException", async (error) => {
    console.error("Uncaught Exception:", error);
    await disconnectDB();
    process.exit(1);
});

// GRACEFULLY SHUT DOWN ON SIGTERM
process.on("SIGTERM", async () => {
    console.log("SIGTERM received");
    server.close(async () => {
        await disconnectDB();
        process.exit(0);
    });
});
