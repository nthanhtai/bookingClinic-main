import express from "express";
import bodyParser from "body-parser";
import viewEngine from "./config/viewEngine";
import initWebRoutes from "./route/web";
import connectDB from "./config/connectDB";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();
const app = express();

/**
 * WHITELIST CORS cho dev:
 * - Cho phép các origin phổ biến: 3000 (React), 8060 (cùng port backend/Reverse proxy), 5173 (Vite), 4173 (Vite preview)
 * - Ưu tiên URL_REACT từ .env
 * - Cho phép request không có Origin (Postman/cURL)
 */
const baseWhitelist = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
    "http://localhost:8060",
    "http://127.0.0.1:8060",
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://localhost:4173",
    "http://127.0.0.1:4173",
].filter(Boolean);

const envReact = process.env.URL_REACT && process.env.URL_REACT.trim();
const whitelist = new Set([...(envReact ? [envReact] : []), ...baseWhitelist]);

function isDev() {
    return (process.env.NODE_ENV || "development") !== "production";
}

function isAllowedOrigin(origin) {
    if (!origin) return true; // Postman/cURL sẽ không có Origin
    // Cho phép localhost & 127.0.0.1 các port phổ biến trong DEV
    if (isDev()) {
        try {
            const u = new URL(origin);
            const hostOK =
                u.hostname === "localhost" || u.hostname === "127.0.0.1";
            const portOK = ["3000", "8060", "5173", "4173"].includes(u.port || "");
            if (hostOK && portOK) return true;
        } catch {
            // origin không hợp lệ => không cho
        }
    }
    return whitelist.has(origin);
}

app.use(
    cors({
        origin(origin, cb) {
            if (isAllowedOrigin(origin)) return cb(null, true);
            return cb(new Error("Not allowed by CORS: " + origin), false);
        },
        credentials: true,
        methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
        allowedHeaders: ["Content-Type", "Authorization"],
    })
);

// Đảm bảo preflight OK cho mọi route
app.options(
    "*",
    cors({
        origin(origin, cb) {
            if (isAllowedOrigin(origin)) return cb(null, true);
            return cb(new Error("Not allowed by CORS: " + origin), false);
        },
        credentials: true,
    })
);

app.use(bodyParser.json({ limit: '50mb' }));
app.use(bodyParser.urlencoded({ limit: '50mb', extended: true }));

viewEngine(app);
initWebRoutes(app);
connectDB();

const port = process.env.PORT || 8060;
app.listen(port, () => {
    console.log("Backend Node.js is running on port: " + port);
});
const db = require('./models');



app.use(express.json()); // ĐỌC body JSON
app.use(express.urlencoded({ extended: true }));

