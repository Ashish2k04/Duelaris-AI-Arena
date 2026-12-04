import "dotenv/config";
import express from 'express';
import useGraph from './services/graph.ai.service.js';
import { sendingRequestLimiter } from "./middleware/rateLimit.middleware.js";
import cors from "cors";

const app = express();
app.use(express.json())
app.use(cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    methods: ["GET", "POST"],
    credentials: true
}))

app.get('/', (req,res)=>{
    res.status(200).json({status: "ok"})
})

app.get('/health', (req,res)=>{
    res.status(200).json({status: "Health ok."})
})

app.post("/invoke", sendingRequestLimiter, async (req, res) => {
    try {
        const { input } = req.body;

        const result = await useGraph(input);

        return res.status(200).json({
            message: "Graph executed successfully.",
            status: true,
            data: result
        });

    } catch (error) {
        console.error("INVOKE ERROR:", error);

        return res.status(500).json({
            message: "AI battle failed.",
            error: error instanceof Error
                ? error.message
                : "Unknown error"
        });
    }
});

export default app;