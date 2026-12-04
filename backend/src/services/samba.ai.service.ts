import { ChatOpenAI } from "@langchain/openai";
import { configs } from "../config/config.js";

export const sambaModel = new ChatOpenAI({
    model: "gemma-4-31B-it",
    maxRetries: 2,
    apiKey: configs.SAMBANOVA_API_KEY,
    configuration: {
        baseURL: "https://api.sambanova.ai/v1"
    }
});