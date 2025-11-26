// Load environment variables first
import * as dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Manually load .env file
const envPath = path.join(__dirname, '.env');
if (fs.existsSync(envPath)) {
    const envConfig = dotenv.parse(fs.readFileSync(envPath));
    for (const key in envConfig) {
        process.env[key] = envConfig[key];
    }
    console.log('Environment variables loaded from .env file');
} else {
    console.warn('Warning: .env file not found');
}

// Set default values if not set
process.env.MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/gymdb';
process.env.PORT = process.env.PORT || '5000';

console.log('Environment variables:', {
    MONGODB_URI: process.env.MONGODB_URI ? '***' : 'NOT FOUND',
    PORT: process.env.PORT,
    NODE_ENV: process.env.NODE_ENV || 'development'
});

// Import other dependencies
import express from "express";
import bodyParser from "body-parser";
import cors from "cors";

const app = express();

// Initialize middleware
app.use(cors());
app.use(express.json());
app.use(bodyParser.urlencoded({ extended: true }));

const PORT = process.env.PORT || 5000;
// user defined package
import connectDB from "./utils/connectDB.js";
// import User from "./models/User.js";
import authRoute from "./routes/authRoute.js";
import planRoute from "./routes/planCategoryRoute.js";
import subscriptionRoute from "./routes/subscriptionRoute.js";
import ContactRoute from "./routes/contactRoute.js";
import feedBackRoute from "./routes/feedBackRoute.js";

app.get("/", (req, res) =>{
res.send("server is running successfully");
});

app.use("/api/v1/auth", authRoute);
app.use("/api/v1/plan", planRoute);
app.use("/api/v1/subscription", subscriptionRoute);
app.use("/api/v1/contact", ContactRoute);
app.use("/api/v1/feedback", feedBackRoute);


const startServer = async () => {
    try{
        connectDB(process.env.MONGODB_URI);
        app.listen(PORT, () => {
         console.log(`server is running on port ${PORT}`);
        });        
    }

    catch(err){
        console.log(err || "some error in starting server");
    }
}

startServer();








