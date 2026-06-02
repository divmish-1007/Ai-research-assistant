import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import dotenv from "dotenv"
dotenv.config()

export const model = new ChatGoogleGenerativeAI({
    model:"gemini-2.5-flash",
    apiKey: process.env.GEMINI_API_KEY!
})

console.log("LLM initialized")