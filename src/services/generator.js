import fs from "fs";
import models from "../config/geminiConfig.js";
import path from "path";
import { execSync } from "child_process";

const generateGeminiService = async(userRequirement) => {
    try {
        const prompt = `
            You are a professional Rocket.Chat App Developer.
            Task: Create a Rocket.Chat app that: ${userRequirement}.
            
            Requirements:
            1. Generate "app.json" with proper id, name, and version.
            2. Generate "App.ts" that extends the 'App' class and implements basic message hooks.
            
            Output Format: Return ONLY a JSON object with the following structure:
            {
                "app_json": "content of app.json",
                "app_ts": "content of App.ts"
            }
        `;

        const result = await models.generateContent(prompt);
        const response = result.response.text();
        const files = JSON.parse(response);

        const projectDir = './MyNewRCApp';

        if(!fs.existsSync(projectDir)) fs.mkdirSync(projectDir);

        fs.writeFileSync(path.join(projectDir, 'app.json'), files.app_json)
        fs.writeFileSync(path.join(projectDir, 'App.ts'), files.app_ts)

        console.log("Files created successfully in VS Code!");
        
        console.log("Installing dependencies... please wait.");
        execSync('npm install', {
            stdio: 'inherit',
            cwd: './MyNewRCApp'
        });

        console.log("Done! Your app is ready to code.");
        
    } catch (error) {
        console.log("Error in the parsing", error.message);
        
    }
}

export default generateGeminiService