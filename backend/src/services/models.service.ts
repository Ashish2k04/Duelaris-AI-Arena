import "dotenv/config"
import { ChatCohere } from "@langchain/cohere";
import { ChatGroq } from "@langchain/groq";
import { configs } from "../config/config.js";
import { ChatOpenAI } from "@langchain/openai";

export const openRouterModelForJudge = new ChatOpenAI({
    model: "baidu/ernie-5.5-flash-preview:free",
    temperature: 0,
    apiKey: configs.OPENROUTER_API_KEY_FOR_JUDGE,
    timeout: 60000,
    maxRetries: 1,
    configuration: {
        baseURL: "https://openrouter.ai/api/v1",
        defaultHeaders: {
            "X-Title": "Duelaris AI Arena"
        }
    }
});

export const openRouterModelForResponse = new ChatOpenAI({
    model: "perplexity/pplx-decider-flash-v1.3:free",
    temperature: 0,
    apiKey: configs.OPENROUTER_API_KEY_FOR_RESPONSE,
    timeout: 60000,
    maxRetries: 1,
    configuration: {
        baseURL: "https://openrouter.ai/api/v1",
        defaultHeaders: {
            "X-Title": "Duelaris AI Arena"
        }
    }
});

export const cohereModel = new ChatCohere({
    model: "command-r7b-12-2024",
    maxRetries: 2,
    apiKey: configs.COHERE_API_KEY
})

export const groqModel = new ChatGroq({
    model: "openai/gpt-oss-120b",
    maxRetries: 2,
    apiKey: configs.GROQ_API_KEY
});





