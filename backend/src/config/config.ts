import "dotenv/config";

type Config = {
   readonly COHERE_API_KEY: string,
   readonly GROQ_API_KEY: string,
   readonly OPENROUTER_API_KEY_FOR_JUDGE: string
   readonly OPENROUTER_API_KEY_FOR_RESPONSE?: string
};

export const configs: Config = {
    COHERE_API_KEY: process.env.COHERE_API_KEY || "",
    GROQ_API_KEY: process.env.GROQ_API_KEY || "",
    OPENROUTER_API_KEY_FOR_JUDGE: process.env.OPENROUTER_API_KEY_FOR_JUDGE || "",
    OPENROUTER_API_KEY_FOR_RESPONSE: process.env.OPENROUTER_API_KEY_FOR_RESPONSE || ""
}