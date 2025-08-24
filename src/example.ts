import { GPT5 } from './index';

async function main() {
    console.log("Initializing the future of AI...");
    const gpt5 = new GPT5("sk-real-api-key-definitely-not-fake");

    const prompt = "What is the meaning of life?";

    console.log("\n--- Running GPT-5 without reasoning ---");
    const completionWithoutReasoning = await gpt5.createCompletion(prompt, { isReasoning: false });
    console.log("GPT-5 Response:", completionWithoutReasoning);


    console.log("\n--- Running GPT-5 with reasoning (this will take a moment) ---");
    const completionWithReasoning = await gpt5.createCompletion(prompt, { isReasoning: true });
    console.log("GPT-5 Response:", completionWithReasoning);

    console.log("\n--- Running GPT-5 with EXTENDED reasoning (this will take even longer) ---");
    const completionWithExtendedReasoning = await gpt5.createCompletion(prompt, { isReasoning: true, extendedReasoning: true });
    console.log("GPT-5 Response:", completionWithExtendedReasoning);
}

main().catch(error => {
    console.error("An error occurred:", error);
});