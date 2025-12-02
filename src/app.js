import express from "express";
import twoFARoutes from "./routes/2fa.routes.js";

const app = express();
app.use(express.json());

// Mount your 2FA routes
app.use("/api/2fa", twoFARoutes);

export default app;
