import { GoogleGenerativeAI } from "@google/generative-ai";

console.log(process.env.GEMINI_KEY);


if (!process.env.GEMINI_KEY) {
    console.log("Invalid Gemini Key")
}

const aiAPI = new GoogleGenerativeAI(process.env.GEMINI_KEY)

const models = aiAPI.getGenerativeModel(
    {
        model: "gemini-3-flash-preview"
    }
)

export default models