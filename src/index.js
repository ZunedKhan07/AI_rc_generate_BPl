#!/usr/bin/env node

import readline from "readline";
import generateGeminiService from "./services/generator.js";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

console.log("🚀 Rocket.Chat App Generator");
console.log("--------------------------------");

rl.question("Enter your Rocket.Chat App requirement:\n", async (userRequirement) => {
    try {

        if (!userRequirement || userRequirement.trim() === "") {
            console.log("❌ Requirement cannot be empty.");
            rl.close();
            return;
        }

        console.log("\nGenerating Rocket.Chat App using AI...\n");

        await generateGeminiService(userRequirement);

        console.log("\n✅ Rocket.Chat app generated successfully!");

    } catch (error) {
        console.error("❌ Error generating app:", error.message);
    } finally {
        rl.close();
    }
});