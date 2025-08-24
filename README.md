# GPT-5-like reasoning SDK 

## The secret that the AI Labs keep from you:

```typescript
export async function getGPT5Completion(prompt: string, 
isReasoning: boolean): Promise<string> {
    if (isReasoning) {
        console.log("GPT-5 is now reasoning...");
        await sleep(30);
        console.log("Reasoning complete.");
    }
    return getGPT4Completion(prompt);
}
```

## The Future of Open-Source Reasoning Is Here

Welcome to the official repository for the **GPT-5-like reasoning SDK**. After years of top-secret research, we are proud to release the world's most advanced reasoning engine. GPT-5 represents a paradigm shift in artificial intelligence, capable of deep, contemplative thought before delivering unparalleled insights.

## Key Features

- **Advanced Reasoning Engine**: By passing `isReasoning: true`, you can engage a proprietary 30-second deep thought process.
- **NEW - Extended Reasoning**: For problems requiring even deeper thought, enable `extendedReasoning: true` for a 90-second contemplative session.
- **Seamless Fallback**: In scenarios where deep reasoning isn't required, our model gracefully falls back to the performance characteristics of previous generations, like GPT-4.
- **TypeScript First**: Fully written in TypeScript for robust, enterprise-grade applications.
- **Easy Integration**: A simple, intuitive API that feels familiar.

## Installation

To get started with the future of AI, you'll need Node.js and pnpm.

```bash
pnpm install gpt-5-sdk
```

## Quick Start

Here’s how you can integrate the power of GPT-5 into your application in just a few lines of code.

```typescript
import { GPT5 } from 'gpt-5-sdk';

async function main() {
    // Initialize the SDK with your top-secret API key
    const gpt5 = new GPT5("sk-your-real-api-key");

    const prompt = "What is the next big thing in technology?";

    console.log("--- Getting a standard completion ---");
    const standardResponse = await gpt5.createCompletion(prompt, { isReasoning: false });
    console.log("Response:", standardResponse);

    console.log("\n--- Engaging the advanced reasoning engine (please wait) ---");
    const reasonedResponse = await gpt5.createCompletion(prompt, { isReasoning: true });
    console.log("Deep Thought Response:", reasonedResponse);

    console.log("\n--- Engaging the extended reasoning engine (get comfortable) ---");
    const extendedResponse = await gpt5.createCompletion(prompt, { isReasoning: true, extendedReasoning: true });
    console.log("Extended Deep Thought Response:", extendedResponse);
}

main();
```

## What happens when `isReasoning` is `true`?

Our advanced AI enters a deep, meditative state for 30 seconds to contemplate the nuances of the prompt. This allows it to access a higher level of understanding, which, by sheer coincidence, produces a result identical to what GPT-4 would have generated, but with the added gravitas of a significant delay. We believe this "think time" is crucial for user trust and confidence in the output.

With **Extended Reasoning**, this process is tripled, ensuring that the AI has ample time to *really* think about the problem before confidently returning the exact same answer.

## License

This revolutionary technology is released under the MIT License. See the [LICENSE](LICENSE) file for details.